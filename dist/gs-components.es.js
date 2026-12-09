import { defineComponent as Z, computed as H, openBlock as C, createElementBlock as I, normalizeClass as ae, createElementVNode as $, createVNode as W, unref as Y, createCommentVNode as Q, withDirectives as yr, createBlock as J, resolveDynamicComponent as Gt, normalizeStyle as pe, withCtx as M, createTextVNode as we, toDisplayString as j, renderSlot as le, inject as wn, onMounted as $t, ref as ee, onBeforeMount as xr, onUnmounted as yn, watch as Ue, onBeforeUnmount as xn, Fragment as he, renderList as me, mergeProps as Le, withKeys as Fe, withModifiers as Pe, createSlots as rt, normalizeProps as Tr, guardReactiveProps as Nr, getCurrentInstance as Ar, useAttrs as Lr, useSlots as Cr } from "vue";
import { VIcon as Be, VProgressCircular as Sr, VMenu as Tn, VCard as Br, VCardText as Pr, VColorPicker as Or, VTextField as Ir, VList as Hr, VListItem as Rr, VBtn as Dr } from "vuetify/components";
import { Ripple as kr } from "vuetify/directives";
import { VBtn as ze } from "vuetify/components/VBtn";
import { VDatePickerMonths as Mr, VDatePickerYears as Ur, VDatePickerMonth as Fr } from "vuetify/components/VDatePicker";
import { VSpacer as Gr } from "vuetify/components/VGrid";
import { VSheet as $r } from "vuetify/components/VSheet";
import { VIcon as Vt } from "vuetify/components/VIcon";
import { VMenu as Nn } from "vuetify/components/VMenu";
import { VSelect as Vr } from "vuetify/components/VSelect";
import { VTextField as An } from "vuetify/components/VTextField";
import { VTooltip as jr } from "vuetify/components/VTooltip";
import { VSkeletonLoader as zr } from "vuetify/components/VSkeletonLoader";
import { createVuetify as qr } from "vuetify";
import { mdi as Wr, aliases as Xr } from "vuetify/iconsets/mdi";
const Zr = { class: "d-flex" }, Yr = { class: "gs-alert-bar__content" }, Jr = { class: "gs-alert-bar__icon" }, Kr = { class: "d-flex flex-column" }, Qr = ["innerHTML"], ei = ["innerHTML"], ti = /* @__PURE__ */ Z({
  __name: "GsAlertBar",
  props: {
    type: { default: "info" },
    title: {},
    message: {},
    fullWidth: { type: Boolean }
  },
  setup(e) {
    const t = e, n = H(() => [
      "gs-alert-bar",
      `gs-${t.type}`,
      {
        "full-width": t.fullWidth
      }
    ]);
    return (r, i) => (C(), I("div", {
      class: ae(n.value),
      role: "alert"
    }, [
      $("div", Zr, [
        $("div", Yr, [
          $("div", Jr, [
            W(Y(Be), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          $("div", Kr, [
            e.title ? (C(), I("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, Qr)) : Q("", !0),
            $("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, ei)
          ])
        ])
      ])
    ], 2));
  }
}), ne = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [r, i] of t)
    n[r] = i;
  return n;
}, ni = /* @__PURE__ */ ne(ti, [["__scopeId", "data-v-5fb92636"]]), ri = {
  key: 1,
  class: "text"
}, ii = /* @__PURE__ */ Z({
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
    const t = e, n = H(() => t.href ? "a" : t.tag || "button"), r = H(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), i = H(() => [
      "gs-button",
      `gs-${t.type}`,
      t.size,
      {
        "full-width": t.fullWidth,
        "is-loading": t.loading,
        "with-icon": t.icon
      }
    ]), a = H(() => {
      switch (t.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (o, l) => yr((C(), J(Gt(n.value), {
      class: ae(i.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: pe({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: M(() => [
        t.icon && !t.loading ? (C(), J(Y(Be), {
          key: 0,
          class: "icon"
        }, {
          default: M(() => [
            we(j(t.icon), 1)
          ]),
          _: 1
        })) : Q("", !0),
        o.$slots.default ? (C(), I("span", ri, [
          le(o.$slots, "default", {}, void 0, !0)
        ])) : Q("", !0),
        t.loading ? (C(), J(Y(Sr), {
          key: 2,
          size: a.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : Q("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [kr, r.value]
    ]);
  }
}), ai = /* @__PURE__ */ ne(ii, [["__scopeId", "data-v-c9c252f8"]]);
var oi = Object.defineProperty, si = Object.defineProperties, li = Object.getOwnPropertyDescriptors, Ke = Object.getOwnPropertySymbols, Ln = Object.prototype.hasOwnProperty, Cn = Object.prototype.propertyIsEnumerable, Yt = (e, t, n) => t in e ? oi(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Oe = (e, t) => {
  for (var n in t || (t = {}))
    Ln.call(t, n) && Yt(e, n, t[n]);
  if (Ke)
    for (var n of Ke(t))
      Cn.call(t, n) && Yt(e, n, t[n]);
  return e;
}, ui = (e, t) => si(e, li(t)), Sn = (e, t) => {
  var n = {};
  for (var r in e)
    Ln.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Ke)
    for (var r of Ke(e))
      t.indexOf(r) < 0 && Cn.call(e, r) && (n[r] = e[r]);
  return n;
}, Jt;
function ci(e, t) {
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
function it(e) {
  return !!(e && typeof e.then == "function");
}
function We(e, t) {
  return it(e) ? Promise.resolve(e).then(t) : t(e);
}
function ht(e, t, n) {
  function r(i) {
    const a = t(i);
    throw e.emit(a), console.error(a), a;
  }
  try {
    const i = n();
    return it(i) ? i.catch(r) : i;
  } catch (i) {
    r(i);
  }
}
function Kt(e) {
  const t = (Array.isArray(e) ? e : [e]).map((a) => `'${a}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function di(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function Bn(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function de(e) {
  return Bn(e) || [];
}
function fi(e, t) {
  return di(t) ? de(t == null ? void 0 : t[e]) : de(t);
}
function xt(e) {
  return Array.from(new Set(e));
}
function Pn(e) {
  return e && e.replace(/\/+$/, "");
}
function hi(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const gi = (e, t) => fetch(e, t);
function pi(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const On = (e = gi) => (t, n) => {
  let r = pi(n == null ? void 0 : n.headers);
  return r["x-api-key"] && (r = Object.assign({ "x-tolgee-sdk-type": "JS", "x-tolgee-sdk-version": "prerelease" }, r)), e(t, Object.assign(Object.assign({}, n), { headers: r }));
};
function be(e) {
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
function mi(e, t, n) {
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
        subscribeNs: (d) => (de(d).forEach((f) => s.namespaces.add(f)), d === void 0 && s.namespaces.add(n()), c)
      };
      return c;
    }
  });
}
function vi(e, t) {
  let n = !0;
  function r() {
    return n;
  }
  const i = Object.freeze({
    onPendingLanguageChange: be(r),
    onLanguageChange: be(r),
    onLoadingChange: be(r),
    onFetchingChange: be(r),
    onInitialLoaded: be(r),
    onRunningChange: be(r),
    onCacheChange: be(r),
    onUpdate: mi(r, e, t),
    onPermanentChange: be(r),
    onError: be(r),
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
class Qt extends Error {
  constructor(t, n, r = !1) {
    const { language: i, namespace: a } = t;
    super(`Tolgee: Failed to fetch record for "${i}"${a && ` and "${a}"`}`), this.cause = n, this.isDev = r, this.name = "RecordFetchError", this.language = i, this.namespace = a;
  }
}
class bi extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class en extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const In = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, r]) => {
    if (r != null) {
      if (typeof r == "object") {
        In(r).forEach((i, a) => {
          t.set(n + "." + a, i);
        });
        return;
      }
      t.set(n, r);
    }
  }), t;
}, Ge = (e) => {
  const [t, ...n] = e.split(":"), r = n.join(":");
  return { language: t, namespace: r || "" };
}, _e = ({ language: e, namespace: t }) => t ? `${e}:${t}` : e;
function _i(e, t, n, r, i, a, o) {
  const l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let s = {}, c = 0;
  function d(m, N, p) {
    const w = _e(m);
    u.set(w, {
      data: In(N),
      version: p
    }), e.onCacheChange.emit(m);
  }
  async function f(m) {
    function N(h) {
      const E = new Qt(m, h);
      throw e.onError.emit(E), console.error(E), E;
    }
    const p = t(m);
    if (it(p)) {
      const h = await p.catch(N);
      if (h !== void 0)
        return h;
    }
    const w = s[_e(m)];
    if (typeof w == "function")
      try {
        return await w();
      } catch (h) {
        N(h);
      }
    else
      return w;
  }
  async function g(m, N) {
    let p;
    if (N)
      try {
        p = await n(m);
      } catch (w) {
        const h = new Qt(m, w, !0);
        e.onError.emit(h), console.warn(h);
      }
    return p || (p = await f(m)), p;
  }
  const y = Object.freeze({
    addStaticData(m) {
      m && (s = Object.assign(Object.assign({}, s), m), Object.entries(m).forEach(([N, p]) => {
        if (typeof p != "function") {
          const w = Ge(N), h = u.get(N);
          (!h || h.version === 0) && d(w, p, 0);
        }
      }));
    },
    invalidate() {
      l.clear(), c += 1;
    },
    addRecord(m, N) {
      d(m, N, c);
    },
    exists(m, N = !1) {
      const p = u.get(_e(m));
      return p && N ? p.version === c : !!p;
    },
    getRecord(m) {
      var N;
      return (N = u.get(_e(r(m)))) === null || N === void 0 ? void 0 : N.data;
    },
    getTranslation(m, N) {
      var p;
      return (p = u.get(_e(m))) === null || p === void 0 ? void 0 : p.data.get(N);
    },
    getTranslationNs(m, N, p) {
      var w;
      for (const h of m)
        for (const E of N) {
          const x = (w = u.get(_e({ language: E, namespace: h }))) === null || w === void 0 ? void 0 : w.data.get(p);
          if (x != null)
            return [h];
        }
      return xt(m);
    },
    getTranslationFallback(m, N, p) {
      var w;
      for (const h of m)
        for (const E of N) {
          const x = (w = u.get(_e({ language: E, namespace: h }))) === null || w === void 0 ? void 0 : w.data.get(p);
          if (x != null)
            return x;
        }
    },
    changeTranslation(m, N, p) {
      var w;
      const h = (w = u.get(_e(m))) === null || w === void 0 ? void 0 : w.data;
      h == null || h.set(N, p), e.onCacheChange.emit(Object.assign(Object.assign({}, m), { key: N }));
    },
    isFetching(m) {
      if (i())
        return !0;
      if (m === void 0)
        return l.size > 0;
      const N = de(m);
      return !!Array.from(l.keys()).find((p) => N.includes(Ge(p).namespace));
    },
    isLoading(m, N) {
      const p = de(N);
      return !!(i() || Array.from(l.keys()).find((w) => {
        const h = Ge(w);
        return (!p.length || p.includes(h.namespace)) && !y.exists({
          namespace: h.namespace,
          language: m
        });
      }));
    },
    async loadRecords(m, N) {
      const p = m.map((h) => {
        const E = r(h), x = _e(E), _ = l.get(x);
        if (_)
          return {
            new: !1,
            promise: _,
            keyObject: E,
            cacheKey: x
          };
        const A = g(E, N) || Promise.resolve(void 0);
        return l.set(x, A), {
          new: !0,
          promise: A,
          keyObject: E,
          cacheKey: x
        };
      });
      a.notify(), o.notify();
      const w = await Promise.all(p.map((h) => h.promise));
      return p.forEach((h, E) => {
        const x = l.get(h.cacheKey) !== h.promise;
        if (h.new && !x) {
          l.delete(h.cacheKey);
          const _ = w[E];
          _ ? y.addRecord(h.keyObject, _) : y.getRecord(h.keyObject) || y.addRecord(h.keyObject, {});
        }
      }), a.notify(), o.notify(), p.map((h) => y.getRecord(h.keyObject));
    },
    getAllRecords() {
      return Array.from(u.entries()).map(([N, p]) => Object.assign(Object.assign({}, Ge(N)), { data: p.data }));
    }
  });
  return y;
}
function Hn(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
  return n;
}
const Ei = {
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
}, Tt = "invalid", wi = "https://app.tolgee.io", yi = ({ key: e }) => e, xi = {
  defaultNs: "",
  observerOptions: Ei,
  observerType: "invisible",
  onFormatError: Tt,
  apiUrl: wi,
  fetch: On(),
  onTranslationMissing: yi
}, Nt = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function tn(e, t) {
  const n = Nt(xi, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = Pn(n.apiUrl), e != null && e.fetch && (n.fetch = On(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function Ti(e, t, n, r, i, a, o, l) {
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
  }, c = async ({ keysAndDefaults: v, target: T }) => {
    var L;
    const B = v.map(({ key: R, ns: se, defaultValue: ye }) => ({
      key: R,
      defaultValue: ye,
      fallbackNamespaces: r(se),
      namespace: i({ key: R, ns: se })[0],
      translation: a({
        key: R,
        ns: se
      })
    }));
    (L = s.ui) === null || L === void 0 || L.handleElementClick(B, T);
  }, d = (v, T) => {
    var L;
    return ((L = s.observer) === null || L === void 0 ? void 0 : L.findPositions(v, T)) || [];
  };
  function f(v) {
    const T = a({
      key: v.key,
      ns: v.ns
    });
    return V.formatTranslation(Object.assign(Object.assign({}, v), { translation: T, formatEnabled: !0 }));
  }
  function g() {
    return { fetch: t().fetch };
  }
  function y(v) {
    s.observer = v == null ? void 0 : v();
  }
  function m() {
    return !!s.observer;
  }
  function N(v) {
    v && s.formatters.push(v);
  }
  function p(v) {
    s.finalFormatter = v;
  }
  function w(v) {
    u.ui = v;
  }
  function h() {
    return !!u.ui;
  }
  function E(v) {
    s.languageStorage = v;
  }
  function x(v) {
    s.languageDetector = v;
  }
  function _() {
    return ht(l.onError, (v) => new en("Tolgee: Failed to load language", v), () => {
      var v;
      return (v = s.languageStorage) === null || v === void 0 ? void 0 : v.getLanguage(g());
    });
  }
  function A() {
    if (!s.languageDetector)
      return;
    const v = n();
    return ht(l.onError, (T) => new bi("Tolgee: Failed to detect language", T), () => {
      var T;
      return (T = s.languageDetector) === null || T === void 0 ? void 0 : T.getLanguage(Object.assign({ availableLanguages: v }, g()));
    });
  }
  function U(v) {
    v && s.backends.push(v);
  }
  function F(v) {
    s.devBackend = v;
  }
  function q(v, T) {
    const L = Object.freeze({
      setFinalFormatter: p,
      addFormatter: N,
      setObserver: y,
      hasObserver: m,
      setUi: w,
      hasUi: h,
      setDevBackend: F,
      addBackend: U,
      setLanguageDetector: x,
      setLanguageStorage: E
    });
    T(v, L);
  }
  const V = Object.freeze({
    addPlugin: q,
    findPositions: d,
    run() {
      var v, T;
      const { apiKey: L, apiUrl: B, projectId: R, observerOptions: se, tagNewKeys: ye, filterTag: dt } = t();
      s.ui = (v = u.ui) === null || v === void 0 ? void 0 : v.call(u, {
        apiKey: L,
        apiUrl: B,
        projectId: R,
        highlight: V.highlight,
        changeTranslation: o,
        findPositions: d,
        onPermanentChange: (ke) => l.onPermanentChange.emit(ke),
        tagNewKeys: ye,
        filterTag: dt
      }), (T = s.observer) === null || T === void 0 || T.run({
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
      const v = n(), T = _();
      return We(T, (L) => (!v || v.includes(L)) && L ? L : A());
    },
    setStoredLanguage(v) {
      return ht(l.onError, (T) => new en("Tolgee: Failed to store language", T), () => {
        var T;
        return (T = s.languageStorage) === null || T === void 0 ? void 0 : T.setLanguage(v, g());
      });
    },
    getDevBackend() {
      return s.devBackend;
    },
    getBackendRecord: async ({ language: v, namespace: T }) => {
      for (const L of s.backends) {
        const B = await L.getRecord(Object.assign({
          language: v,
          namespace: T
        }, g()));
        if (B !== void 0)
          return B;
      }
    },
    getBackendDevRecord: async ({ language: v, namespace: T }) => {
      var L;
      const { apiKey: B, apiUrl: R, projectId: se, filterTag: ye } = t();
      return (L = s.devBackend) === null || L === void 0 ? void 0 : L.getRecord(Object.assign({
        apiKey: B,
        apiUrl: R,
        projectId: se,
        language: v,
        namespace: T,
        filterTag: ye
      }, g()));
    },
    getLanguageDetector() {
      return s.languageDetector;
    },
    retranslate() {
      var v;
      (v = s.observer) === null || v === void 0 || v.retranslate();
    },
    highlight: (v, T) => {
      var L, B;
      return ((B = (L = s.observer) === null || L === void 0 ? void 0 : L.highlight) === null || B === void 0 ? void 0 : B.call(L, v, T)) || { unhighlight() {
      } };
    },
    unwrap(v) {
      var T;
      return s.observer ? (T = s.observer) === null || T === void 0 ? void 0 : T.unwrap(v) : { text: v, keys: [] };
    },
    wrap(v) {
      var T;
      return s.observer ? (T = s.observer) === null || T === void 0 ? void 0 : T.wrap(v) : v.translation;
    },
    hasDevBackend() {
      return !!V.getDevBackend();
    },
    formatTranslation(v) {
      var T, { formatEnabled: L } = v, B = Hn(v, ["formatEnabled"]);
      const { key: R, translation: se, defaultValue: ye, noWrap: dt, params: ke, ns: _r, orEmpty: Er } = B, Me = se ?? ye;
      let qt = "";
      se == null && (qt = t().onTranslationMissing(B));
      let ue = Me ?? (Er ? "" : qt);
      const je = e(), Wt = L || !(!((T = s.observer) === null || T === void 0) && T.outputNotFormattable), Xt = (Se) => s.observer && !dt ? s.observer.wrap({
        key: R,
        translation: Se,
        defaultValue: ye,
        params: ke,
        ns: _r
      }) : Se;
      ue = Xt(ue);
      try {
        if (Me && je && Wt)
          for (const Se of s.formatters)
            ue = Se.format({
              translation: ue,
              language: je,
              params: ke
            });
        s.finalFormatter && Me && je && Wt && (ue = s.finalFormatter.format({
          translation: ue,
          language: je,
          params: ke
        }));
      } catch (Se) {
        console.error(Se);
        const wr = hi(Se) || Tt, ft = t().onFormatError, Zt = typeof ft;
        Zt === "string" ? ue = ft : Zt === "function" ? ue = ft(wr, B) : ue = Tt, ue = Xt(ue);
      }
      return ue;
    }
  });
  return V;
}
const nn = (e, t, n) => {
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
function Ni(e, t, n) {
  let r = tn(), i;
  const a = Object.freeze({
    init(o) {
      r = tn(o, r);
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
      de(o).forEach((u) => {
        const s = r.activeNamespaces.get(u);
        s !== void 0 ? r.activeNamespaces.set(u, s + 1) : r.activeNamespaces.set(u, 1);
      });
    },
    removeActiveNs(o) {
      de(o).forEach((u) => {
        const s = r.activeNamespaces.get(u);
        s !== void 0 && s > 1 ? r.activeNamespaces.set(u, s - 1) : r.activeNamespaces.delete(u);
      });
    },
    getRequiredNamespaces() {
      return xt([
        ...r.initialOptions.ns || [r.initialOptions.defaultNs],
        ...de(r.initialOptions.fallbackNs),
        ...r.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(o) {
      const l = o || a.getLanguage();
      return l ? xt([
        l,
        ...fi(l, r.initialOptions.fallbackLanguage)
      ]) : [];
    },
    getFallbackNs() {
      return de(r.initialOptions.fallbackNs);
    },
    getDefaultNs(o) {
      return o === void 0 ? r.initialOptions.defaultNs : o;
    },
    getAvailableLanguages() {
      if (r.initialOptions.availableLanguages)
        return r.initialOptions.availableLanguages;
      if (r.initialOptions.staticData) {
        const o = Object.keys(r.initialOptions.staticData).map((l) => Ge(l).language);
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
      o ? i = Object.assign(Object.assign({}, o), { apiUrl: Pn(o.apiUrl) }) : i = void 0;
    }
  });
  return a;
}
function Ai(e) {
  var { ns: t, noWrap: n, orEmpty: r, params: i, language: a } = e, o = Hn(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: r,
    language: a
  }), { params: Object.assign({}, o) });
}
const Qe = (e, ...t) => {
  let n = {}, r;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], r = t[1]) : typeof t[0] == "object" && (r = t[0])), r && (n = Object.assign(Object.assign({}, Ai(r)), n)), n;
};
function Li({ options: e }) {
  const t = vi(u, s), n = nn(!1, () => o.isFetching(), t.onFetchingChange.emit), r = nn(!1, () => x.isLoading(), t.onLoadingChange.emit), i = Ni(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), a = Ti(i.getLanguage, i.getInitialOptions, i.getAvailableLanguages, c, N, p, f, t), o = _i(t, a.getBackendRecord, a.getBackendDevRecord, i.withDefaultNs, i.isInitialLoading, n, r);
  e && g(e);
  let l;
  t.onUpdate.listen(() => {
    i.isRunning() && a.retranslate();
  });
  function u() {
    return i.getFallbackNs();
  }
  function s(_) {
    return i.getDefaultNs(_);
  }
  function c(_) {
    return [...de(s(_)), ...u()];
  }
  function d(_) {
    return [
      ...de(_ ?? s()),
      ...i.getRequiredNamespaces()
    ];
  }
  function f(_, A, U) {
    const F = i.withDefaultNs(_), q = o.getTranslation(F, A);
    return o.changeTranslation(F, A, U), {
      revert() {
        o.changeTranslation(F, A, q);
      }
    };
  }
  function g(_) {
    i.init(_), o.addStaticData(i.getInitialOptions().staticData);
  }
  function y(_, A) {
    const U = i.getFallbackLangs(_), F = d(A), q = [];
    return U.forEach((V) => {
      F.forEach((v) => {
        o.exists({ language: V, namespace: v }, !0) || q.push({ language: V, namespace: v });
      });
    }), q;
  }
  function m(_, A) {
    const U = y(_, A);
    if (U.length)
      return We(x.loadRecords(U), () => {
      });
  }
  function N({ key: _, ns: A }) {
    const U = i.getFallbackLangs(), F = c(A ?? void 0);
    return o.getTranslationNs(F, U, _);
  }
  function p({ key: _, ns: A, language: U }) {
    const F = c(A ?? void 0), q = i.getFallbackLangs(U);
    return o.getTranslationFallback(F, q, _);
  }
  function w() {
    const _ = We(h(), () => m());
    if (it(_))
      return i.setInitialLoading(!0), n.notify(), r.notify(), Promise.resolve(_).then(() => {
        i.setInitialLoading(!1), n.notify(), r.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function h() {
    if (i.getLanguage())
      return;
    const A = a.getInitialLanguage();
    return We(A, (U) => {
      const F = U || i.getInitialOptions().defaultLanguage;
      F && i.setLanguage(F);
    });
  }
  function E() {
    if ((a.getLanguageDetector() || a.getLanguageStorage()) && !i.getAvailableLanguages())
      throw new Error(Kt("availableLanguages"));
    if (!i.getLanguage() && !i.getInitialOptions().defaultLanguage)
      throw new Error(Kt(["defaultLanguage", "language"]));
  }
  const x = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), i), a), o), {
    init: g,
    getTranslation: p,
    changeTranslation: f,
    getTranslationNs: N,
    getDefaultAndFallbackNs: c,
    findPositions: a.findPositions,
    getRequiredRecords: y,
    async changeLanguage(_) {
      i.getPendingLanguage() === _ && i.getLanguage() === _ || (i.setPendingLanguage(_), i.isRunning() && await m(_), _ === i.getPendingLanguage() && (i.setLanguage(_), await a.setStoredLanguage(_)));
    },
    async addActiveNs(_, A) {
      A || i.addActiveNs(_), i.isRunning() && await m(void 0, _);
    },
    loadRecords(_) {
      return o.loadRecords(_, x.isDev());
    },
    async loadRecord(_) {
      return (await x.loadRecords([_]))[0];
    },
    isLoading(_) {
      return o.isLoading(i.getLanguage(), _);
    },
    isLoaded(_) {
      const A = i.getLanguage();
      if (!A)
        return !1;
      const U = i.getFallbackLangs(A), F = d(_), q = [];
      return U.forEach((V) => {
        F.forEach((v) => {
          o.exists({ language: V, namespace: v }) || q.push({ language: V, namespace: v });
        });
      }), q.length === 0;
    },
    t: (..._) => {
      const A = Qe(..._), U = p(A);
      return a.formatTranslation(Object.assign(Object.assign({}, A), { translation: U }));
    },
    isDev() {
      return !!(i.getInitialOptions().apiKey && i.getInitialOptions().apiUrl);
    },
    run() {
      return E(), i.isRunning() || (i.setRunning(!0), a.run(), l = w()), Promise.resolve(l);
    },
    stop() {
      i.isRunning() && (a.stop(), i.setRunning(!1));
    }
  }));
  return x;
}
function Ci(e) {
  const t = Li({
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
const Si = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = Nt(e.options, n), t;
    },
    init(n) {
      const r = Ci(Nt(e.options, n));
      return e.plugins.forEach(r.addPlugin), r;
    }
  });
  return t;
}, Rn = 0, At = 1, Bi = 2;
let Pi = class extends Error {
  constructor(t, n, r) {
    let i, a = "";
    t === Rn ? i = "Empty parameter" : t === At ? (i = "Unexpected character", a = "Did you forget to use FormatIcu to render ICU message syntax?") : i = "Unexpected end", super(`Tolgee parser: ${i} at ${n} in "${r}"` + (a ? `
` + a : "")), this.code = t, this.index = n;
  }
};
function rn(e) {
  return /\s/.test(e);
}
const xe = 0, Lt = 1, Xe = 2, gt = 3, pt = 4, Oi = /* @__PURE__ */ new Set([
  Xe,
  Lt,
  xe
]), Ct = "'", Ii = /* @__PURE__ */ new Set(["{", "}", Ct]), Hi = (e) => /[0-9a-zA-Z_]/.test(e);
function Ri(e) {
  let t = xe, n = "", r = "", i = "";
  const a = [], o = [];
  let l = 0;
  function u(f) {
    throw new Pi(f, l, e);
  }
  const s = () => {
    a.push(n), n = "";
  }, c = () => {
    Hi(i) || u(At), r += i;
  }, d = () => {
    r === "" && u(Rn), o.push(r), r = "";
  };
  for (l = 0; l < e.length; l++)
    switch (i = e[l], t) {
      case xe:
        i === Ct ? (n += i, t = Lt) : i === "{" ? (s(), t = gt) : (n += i, t = xe);
        break;
      case Lt:
        Ii.has(i) ? (n = n.slice(0, -1) + i, t = Xe) : (n += i, t = xe);
        break;
      case Xe:
        i === Ct ? t = xe : (n += i, t = Xe);
        break;
      case gt:
        i === "}" ? (d(), t = xe) : rn(i) ? r !== "" && (d(), t = pt) : (c(), t = gt);
        break;
      case pt:
        i == "}" ? t = xe : rn(i) ? t = pt : u(At);
    }
  return Oi.has(t) || u(Bi), s(), [a, o];
}
function Di(e, t) {
  const [n, r] = Ri(e), i = [n[0]];
  for (let a = 1; a < n.length; a++) {
    const o = t == null ? void 0 : t[r[a - 1]];
    if (o === void 0)
      throw new Error(`Missing parameter "${r[a - 1]}" in "${e}"`);
    i.push(String(o)), i.push(n[a]);
  }
  return i.join("");
}
function ki() {
  return {
    format: ({ translation: e, params: t }) => Di(e, t)
  };
}
const Mi = () => (e, t) => (t.setFinalFormatter(ki()), e);
var mt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, an = {};
(function(e) {
  function t(p, w) {
    var h;
    return p instanceof Buffer ? h = p : h = Buffer.from(p.buffer, p.byteOffset, p.byteLength), h.toString(w);
  }
  var n = function(p) {
    return Buffer.from(p);
  };
  function r(p) {
    for (var w = 0, h = Math.min(256 * 256, p.length + 1), E = new Uint16Array(h), x = [], _ = 0; ; ) {
      var A = w < p.length;
      if (!A || _ >= h - 1) {
        var U = E.subarray(0, _), F = U;
        if (x.push(String.fromCharCode.apply(null, F)), !A)
          return x.join("");
        p = p.subarray(w), w = 0, _ = 0;
      }
      var q = p[w++];
      if ((q & 128) === 0)
        E[_++] = q;
      else if ((q & 224) === 192) {
        var V = p[w++] & 63;
        E[_++] = (q & 31) << 6 | V;
      } else if ((q & 240) === 224) {
        var V = p[w++] & 63, v = p[w++] & 63;
        E[_++] = (q & 31) << 12 | V << 6 | v;
      } else if ((q & 248) === 240) {
        var V = p[w++] & 63, v = p[w++] & 63, T = p[w++] & 63, L = (q & 7) << 18 | V << 12 | v << 6 | T;
        L > 65535 && (L -= 65536, E[_++] = L >>> 10 & 1023 | 55296, L = 56320 | L & 1023), E[_++] = L;
      }
    }
  }
  function i(p) {
    for (var w = 0, h = p.length, E = 0, x = Math.max(32, h + (h >>> 1) + 7), _ = new Uint8Array(x >>> 3 << 3); w < h; ) {
      var A = p.charCodeAt(w++);
      if (A >= 55296 && A <= 56319) {
        if (w < h) {
          var U = p.charCodeAt(w);
          (U & 64512) === 56320 && (++w, A = ((A & 1023) << 10) + (U & 1023) + 65536);
        }
        if (A >= 55296 && A <= 56319)
          continue;
      }
      if (E + 4 > _.length) {
        x += 8, x *= 1 + w / p.length * 2, x = x >>> 3 << 3;
        var F = new Uint8Array(x);
        F.set(_), _ = F;
      }
      if ((A & 4294967168) === 0) {
        _[E++] = A;
        continue;
      } else if ((A & 4294965248) === 0)
        _[E++] = A >>> 6 & 31 | 192;
      else if ((A & 4294901760) === 0)
        _[E++] = A >>> 12 & 15 | 224, _[E++] = A >>> 6 & 63 | 128;
      else if ((A & 4292870144) === 0)
        _[E++] = A >>> 18 & 7 | 240, _[E++] = A >>> 12 & 63 | 128, _[E++] = A >>> 6 & 63 | 128;
      else
        continue;
      _[E++] = A & 63 | 128;
    }
    return _.slice ? _.slice(0, E) : _.subarray(0, E);
  }
  var a = "Failed to ", o = function(p, w, h) {
    if (p)
      throw new Error("".concat(a).concat(w, ": the '").concat(h, "' option is unsupported."));
  }, l = typeof Buffer == "function" && Buffer.from, u = l ? n : i;
  function s() {
    this.encoding = "utf-8";
  }
  s.prototype.encode = function(p, w) {
    return o(w && w.stream, "encode", "stream"), u(p);
  };
  function c(p) {
    var w;
    try {
      var h = new Blob([p], { type: "text/plain;charset=UTF-8" });
      w = URL.createObjectURL(h);
      var E = new XMLHttpRequest();
      return E.open("GET", w, !1), E.send(), E.responseText;
    } finally {
      w && URL.revokeObjectURL(w);
    }
  }
  var d = !l && typeof Blob == "function" && typeof URL == "function" && typeof URL.createObjectURL == "function", f = ["utf-8", "utf8", "unicode-1-1-utf-8"], g = r;
  l ? g = t : d && (g = function(p) {
    try {
      return c(p);
    } catch {
      return r(p);
    }
  });
  var y = "construct 'TextDecoder'", m = "".concat(a, " ").concat(y, ": the ");
  function N(p, w) {
    o(w && w.fatal, y, "fatal"), p = p || "utf-8";
    var h;
    if (l ? h = Buffer.isEncoding(p) : h = f.indexOf(p.toLowerCase()) !== -1, !h)
      throw new RangeError("".concat(m, " encoding label provided ('").concat(p, "') is invalid."));
    this.encoding = p, this.fatal = !1, this.ignoreBOM = !1;
  }
  N.prototype.decode = function(p, w) {
    o(w && w.stream, "decode", "stream");
    var h;
    return p instanceof Uint8Array ? h = p : p.buffer instanceof ArrayBuffer ? h = new Uint8Array(p.buffer) : h = new Uint8Array(p), g(h, this.encoding);
  }, e.TextEncoder = e.TextEncoder || s, e.TextDecoder = e.TextDecoder || N;
})(typeof window < "u" ? window : mt);
const Ui = /* @__PURE__ */ ci({
  __proto__: null,
  default: an
}, [an]);
(Jt = console.assert) == null || Jt.call(console, Ui);
function Fi(e, t) {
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
function Gi({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: r = 1,
  timeout: i = 300
}) {
  let a = !1;
  const o = () => new Promise((u, s) => {
    const c = Fi(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(y, i);
    function f(m) {
      clearTimeout(d), g(), u(m);
    }
    function g() {
      c.unsubscribe();
    }
    function y() {
      g(), s();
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
function $i() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: r, promise: i } = Gi({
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
const Vi = "tolgee-in-context-tools.umd.min.js", ji = "@tolgee/in-context-tools", zi = "InContextTools", qi = "https://cdn.jsdelivr.net/npm";
function Wi(e) {
  return new Promise((t, n) => {
    const r = document.createElement("script");
    r.src = e, r.addEventListener("load", () => t()), r.addEventListener("error", (i) => n(i.error)), document.head.appendChild(r);
  });
}
let vt = null;
function Xi(e) {
  return vt || (vt = Wi(
    `${qi}/@tolgee/web@${e}/dist/${Vi}`
  ).then(() => window[ji][zi])), vt;
}
const Dn = "__tolgee_apiKey", kn = "__tolgee_apiUrl";
function on() {
  const e = sessionStorage.getItem(Dn) || void 0, t = sessionStorage.getItem(kn) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function Zi() {
  sessionStorage.removeItem(Dn), sessionStorage.removeItem(kn);
}
function Yi(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let Mn = () => (e) => e;
const Ji = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
Ji() && (Mn = () => (e) => {
  const t = $i(), n = () => ({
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
    const a = await Xi(
      "prerelease"
    );
    return (o) => {
      const l = on();
      return o.addPlugin(a({ credentials: l })), o;
    };
  };
  return e.on("running", ({ value: a }) => {
    a && Yi(() => {
      t.update(n()).catch(Zi);
    });
  }), on() && r().then((a) => {
    e.addPlugin(a);
  }).catch((a) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(a);
  }), e;
});
const Ki = (e, t, n, r) => {
  var i = r, { signal: a } = i, o = Sn(i, ["signal"]);
  const l = new AbortController();
  return new Promise((u, s) => {
    const c = e(t, Oe({ signal: l.signal }, o));
    let d = !1;
    function f(m) {
      !d && u(m), d = !0;
    }
    function g(m) {
      !d && s(m), d = !0;
    }
    function y() {
      const m = new Error(`TIMEOUT: ${t}`);
      l.abort(m), g(m);
    }
    if (a && a.addEventListener("abort", y), n !== void 0) {
      const m = setTimeout(y, n);
      c.finally(() => clearTimeout(m));
    }
    c.catch(g).then(f);
  });
};
function sn(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const Qi = ({ namespace: e, language: t, prefix: n }) => e ? `${sn(n)}/${e}/${t}.json` : `${sn(n)}/${t}.json`;
function ea(e) {
  return e.json();
}
const ln = {
  prefix: "/i18n",
  getPath: Qi,
  getData: ea,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function ta(e) {
  const t = ui(Oe(Oe({}, ln), e), {
    headers: Oe(Oe({}, ln.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: r,
    getData: i,
    headers: a,
    timeout: o,
    fallbackOnFail: l
  } = t, u = Sn(t, [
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
        const g = await Ki(d, f, o, Oe({
          headers: a
        }, u));
        if (!g.ok)
          throw new Error(`${g.url} ${g.status}`);
        return await i(g);
      } catch (g) {
        if (l)
          return;
        throw g;
      }
    }
  };
}
const na = (e) => (t, n) => (n.addBackend(ta(e)), t);
function ra() {
  return Si().use(Mn());
}
const ia = () => (e) => e;
Z({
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
    const t = wn("tolgeeContext");
    e.tolgee && (t.value.tolgee = e.tolgee);
    const n = H(() => t.value.tolgee);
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
    $t(() => {
      t.value.isInitialRender = !1;
    });
    const r = ee(!n.value.isLoaded());
    return xr(() => {
      n.value.run().finally(() => {
        r.value = !1;
      });
    }), yn(() => {
      n.value.stop();
    }), { isLoading: r };
  },
  render() {
    var e, t, n, r;
    return this.isLoading ? ((r = (n = this.$slots).fallback) === null || r === void 0 ? void 0 : r.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const Un = (e) => {
  const t = Bn(e), n = wn("tolgeeContext"), r = H(() => n.value.tolgee);
  if (!r.value)
    throw new Error("Tolgee instance not provided");
  const i = ee(u()), a = r.value.onNsUpdate(() => {
    i.value = u(), o.value = !r.value.isLoaded(t);
  });
  a.subscribeNs(t), r.value.addActiveNs(t), yn(() => {
    a == null || a.unsubscribe(), r.value.removeActiveNs(t);
  });
  const o = ee(!r.value.isLoaded(t)), l = (s) => {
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
Z({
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
    const { t: e } = Un();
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
const at = (e) => {
  const { t, isLoading: n } = Un(e);
  return { t: H(() => (...i) => {
    const a = Qe(...i);
    return t.value(a);
  }), isLoading: n };
}, aa = {
  install(e, t) {
    const n = t == null ? void 0 : t.tolgee;
    if (!n)
      throw new Error("Tolgee instance not passed in options");
    const r = !!(t != null && t.enableSSR), i = ee({
      tolgee: n,
      isInitialRender: r
    });
    if (e.provide("tolgeeContext", i), r) {
      const a = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...l) => {
        const u = Qe(...l);
        return n.t(Object.assign({}, u));
      } }), o = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...l) => {
        const u = Qe(...l);
        return n.t(Object.assign(Object.assign({}, u), { noWrap: !0 }));
      } });
      i.value.tolgee = o(), Ue(() => i.value.isInitialRender, (l) => {
        l || (i.value.tolgee = a());
      });
    }
    i.value.tolgee.on("cache", () => {
      i.value.tolgee = Object.freeze(Object.assign({}, i.value.tolgee));
    }), e.config.globalProperties.$t = (...a) => i.value.tolgee.t(...a), e.config.globalProperties.$tolgee = i.value.tolgee;
  }
}, oa = ["disabled", "aria-label"], sa = {
  key: 0,
  class: "gs-copy-button__label"
}, la = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, ua = 2e3, ca = /* @__PURE__ */ Z({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, r = t, { t: i } = at(), a = ee("idle");
    let o, l = !1;
    const u = H(() => n.disabled || n.text === ""), s = H(() => !n.label), c = H(() => ({
      idle: n.label || i.value("copy"),
      copied: i.value("copied"),
      failed: i.value("copy_failed")
    })), d = H(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[a.value]
    );
    function f(y) {
      a.value = y, clearTimeout(o), o = setTimeout(() => a.value = "idle", ua);
    }
    async function g() {
      var y;
      if (!u.value) {
        try {
          if (!((y = navigator.clipboard) != null && y.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (m) {
          if (l) return;
          f("failed"), r("error", m);
          return;
        }
        l || (f("copied"), r("copied"));
      }
    }
    return xn(() => {
      l = !0, clearTimeout(o);
    }), (y, m) => (C(), I("button", {
      type: "button",
      class: ae([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${a.value}`,
        { "gs-copy-button--icon-only": s.value }
      ]),
      disabled: u.value,
      "aria-label": s.value ? Y(i)("copy") : void 0,
      onClick: g
    }, [
      W(Y(Be), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: M(() => [
          we(j(d.value), 1)
        ]),
        _: 1
      }),
      s.value ? Q("", !0) : (C(), I("span", sa, [
        (C(!0), I(he, null, me(c.value, (N, p) => (C(), I("span", {
          key: p,
          class: ae([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": p === a.value }
          ])
        }, j(N), 3))), 128))
      ])),
      $("span", la, j(a.value === "idle" ? "" : c.value[a.value]), 1)
    ], 10, oa));
  }
}), Fn = /* @__PURE__ */ ne(ca, [["__scopeId", "data-v-cca9e044"]]), da = { class: "gs-code-block__header" }, fa = {
  key: 0,
  class: "gs-code-block__title"
}, ha = { class: "gs-code-block__pre" }, ga = /* @__PURE__ */ Z({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = at();
    return (r, i) => (C(), I("div", {
      class: ae(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      $("div", da, [
        t.title ? (C(), I("span", fa, j(t.title), 1)) : Q("", !0),
        W(Fn, {
          class: "gs-code-block__copy",
          text: t.code,
          label: Y(n)("copy"),
          size: "small",
          onCopied: i[0] || (i[0] = (a) => r.$emit("copied")),
          onError: i[1] || (i[1] = (a) => r.$emit("error", a))
        }, null, 8, ["text", "label"])
      ]),
      $("pre", ha, [
        $("code", null, j(t.code), 1)
      ])
    ], 2));
  }
}), pa = /* @__PURE__ */ ne(ga, [["__scopeId", "data-v-0e5a9a88"]]), ma = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], va = {
  key: 0,
  class: "gs-color-picker-label"
}, ba = /* @__PURE__ */ Z({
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
    const n = e, r = t, { t: i } = at(), a = H(() => n.placeholder ?? i.value("select_a_color")), o = H(
      () => {
        var f;
        return (f = n.colorModes) != null && f.length ? n.colorModes : ["hex"];
      }
    ), l = H(
      () => n.modelValue ? i.value("color_picker_open", { color: n.modelValue }) : i.value("color_picker_open_empty")
    ), u = H(
      () => n.label ? i.value("color_picker_for", { label: n.label }) : i.value("color_picker")
    ), s = ee(!1);
    function c() {
      n.disabled || (s.value = !0);
    }
    function d(f) {
      var g;
      r("update:modelValue", ""), (g = f.currentTarget.closest(".gs-color-picker")) == null || g.focus();
    }
    return (f, g) => (C(), J(Y(Tn), {
      modelValue: s.value,
      "onUpdate:modelValue": g[3] || (g[3] = (y) => s.value = y),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: M(({ props: y }) => [
        $("div", Le({
          "aria-disabled": e.disabled || void 0,
          "aria-label": l.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, y, {
          onClick: g[1] || (g[1] = Pe(() => {
          }, ["stop"])),
          onKeydown: [
            Fe(Pe(c, ["prevent"]), ["enter"]),
            Fe(Pe(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (C(), I("label", va, j(e.label), 1)) : Q("", !0),
          W(Y(Ir), {
            "aria-label": e.label || a.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: a.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": g[0] || (g[0] = (m) => r("update:modelValue", m))
          }, rt({
            prepend: M(() => [
              $("div", {
                style: pe({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: M(() => [
                W(Y(Be), {
                  "aria-label": Y(i)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: Pe(d, ["stop"]),
                  onKeydown: [
                    Fe(Pe(d, ["prevent", "stop"]), ["enter"]),
                    Fe(Pe(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, ma)
      ]),
      default: M(() => [
        W(Y(Br), null, {
          default: M(() => [
            W(Y(Pr), { class: "pa-0" }, {
              default: M(() => [
                W(Y(Or), {
                  "aria-label": u.value,
                  "model-value": e.modelValue,
                  modes: o.value,
                  "onUpdate:modelValue": g[2] || (g[2] = (y) => r("update:modelValue", y))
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
}), _a = /* @__PURE__ */ ne(ba, [["__scopeId", "data-v-3fb49d05"]]), Ea = { class: "gs-calendar__header" }, wa = { class: "gs-calendar__body" }, ya = 10, xa = 5, Ta = /* @__PURE__ */ Z({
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
    function i(v, T) {
      if (!v) return;
      const L = typeof v == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(v) : null, B = L ? new Date(+L[1], +L[2] - 1, +L[3]) : new Date(v);
      if (!Number.isNaN(B.getTime()))
        return T === "start" ? new Date(B.getFullYear(), B.getMonth(), B.getDate()) : new Date(B.getFullYear(), B.getMonth(), B.getDate(), 23, 59, 59, 999);
    }
    const a = H(() => i(n.min, "start")), o = H(() => i(n.max, "end")), l = H(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), u = H(() => {
      const [v] = l.value, T = l.value[l.value.length - 1];
      if (!n.range || l.value.length < 2) return l.value;
      const L = [];
      for (const B = new Date(v); B <= T; B.setDate(B.getDate() + 1))
        L.push(new Date(B.getFullYear(), B.getMonth(), B.getDate()));
      return L;
    });
    function s() {
      const v = l.value[0] ?? /* @__PURE__ */ new Date();
      return a.value && v < a.value ? a.value : o.value && v > o.value ? o.value : v;
    }
    const c = ee(s().getMonth()), d = ee(s().getFullYear()), f = ee("days"), g = H(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), y = (/* @__PURE__ */ new Date()).getFullYear(), m = H(() => a.value ?? new Date(y - ya, 0, 1)), N = H(() => o.value ?? new Date(y + xa, 11, 31)), p = H(
      () => !a.value || new Date(d.value, c.value, 1) > a.value
    ), w = H(
      () => !o.value || new Date(d.value, c.value + 1, 1) <= o.value
    );
    function h(v, T) {
      if (!n.allowedDates) return !0;
      for (const L = new Date(v); L <= T; L.setDate(L.getDate() + 1))
        if (n.allowedDates(new Date(L))) return !0;
      return !1;
    }
    const E = (v) => h(new Date(d.value, v, 1), new Date(d.value, v + 1, 0)), x = (v) => h(new Date(v, 0, 1), new Date(v, 11, 31));
    function _(v) {
      f.value = f.value === v ? "days" : v;
    }
    function A(v) {
      const T = new Date(d.value, c.value + v, 1);
      c.value = T.getMonth(), d.value = T.getFullYear();
    }
    function U(v) {
      c.value = v, f.value = "days";
    }
    function F(v) {
      d.value = v, f.value = "days";
    }
    function q(v) {
      v.stopPropagation();
    }
    function V(v) {
      const T = [].concat(v).map((B) => new Date(B));
      if (!n.range) {
        T[0] && r("update:modelValue", T[0]);
        return;
      }
      const [L] = l.value;
      if (!T.length && l.value.length === 1 && L) {
        const B = new Date(L.getFullYear(), L.getMonth(), L.getDate(), 23, 59, 59, 999);
        r("update:modelValue", [L, B]);
      } else r("update:modelValue", T);
    }
    return (v, T) => (C(), J($r, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: Fe(q, ["enter"])
    }, {
      default: M(() => [
        $("div", Ea, [
          W(ze, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: T[0] || (T[0] = (L) => _("months"))
          }, {
            default: M(() => [
              we(j(g.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          W(ze, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: T[1] || (T[1] = (L) => _("years"))
          }, {
            default: M(() => [
              we(j(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          W(Gr),
          $("div", {
            class: ae(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            W(ze, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !p.value,
              onClick: T[2] || (T[2] = (L) => A(-1))
            }, null, 8, ["disabled"]),
            W(ze, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !w.value,
              onClick: T[3] || (T[3] = (L) => A(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        $("div", wa, [
          f.value === "months" ? (C(), J(Mr, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: a.value,
            max: o.value,
            "allowed-months": E,
            color: "green",
            "onUpdate:modelValue": U
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (C(), J(Ur, {
            key: 1,
            "model-value": d.value,
            min: m.value,
            max: N.value,
            "allowed-years": x,
            color: "green",
            "onUpdate:modelValue": F
          }, null, 8, ["model-value", "min", "max"])) : (C(), J(Fr, {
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
            "onUpdate:modelValue": V,
            "onUpdate:month": T[4] || (T[4] = (L) => c.value = L),
            "onUpdate:year": T[5] || (T[5] = (L) => d.value = L)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Gn = /* @__PURE__ */ ne(Ta, [["__scopeId", "data-v-8259688d"]]), Na = ["aria-busy"], Aa = { class: "gs-filter__title" }, La = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], Ca = { class: "gs-filter__title" }, un = 48, Sa = /* @__PURE__ */ Z({
  __name: "GsFilter",
  props: {
    modelValue: {},
    categories: {},
    variant: { default: "dark" },
    date: { default: null },
    minDate: { default: void 0 },
    maxDate: { default: void 0 },
    allowedDates: { type: Function, default: void 0 },
    loading: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "update:date"],
  setup(e, { emit: t }) {
    const n = e, r = t;
    function i(h, E) {
      if (h.date) return c(h, E.currentTarget);
      h.value !== n.modelValue && r("update:modelValue", h.value);
    }
    const a = ee(null), o = ee(), l = ee(null), u = H(() => n.categories.some((h) => h.date)), s = H({
      get: () => !!a.value,
      set: (h) => {
        h || (a.value = null);
      }
    });
    function c(h, E) {
      o.value = E, l.value = h.value === n.modelValue ? n.date : null, a.value = h;
    }
    Ue(a, (h, E) => {
      var x, _;
      h || !E || (x = document.activeElement) != null && x.closest(".gs-filter__calendar") && ((_ = o.value) == null || _.focus({ preventScroll: !0 }));
    });
    function d(h) {
      const E = a.value;
      !E || !h || (l.value = h, !(E.date === "range" && (!Array.isArray(h) || h.length < 2)) && (r("update:date", h), E.value !== n.modelValue && r("update:modelValue", E.value), a.value = null));
    }
    const f = H(
      () => n.categories.length ? n.categories : [1, 2, 3].map((h) => ({ title: "", value: `placeholder-${h}` }))
    ), g = ee(null), y = ee(!1), m = ee(!1);
    function N() {
      const h = g.value;
      h && (y.value = h.scrollLeft > 1, m.value = h.scrollLeft + h.clientWidth < h.scrollWidth - 1);
    }
    function p(h) {
      var U, F;
      const E = g.value, x = E == null ? void 0 : E.querySelector(".gs-filter__option--active");
      if (!E || !x) return;
      const _ = x.offsetLeft, A = _ + x.offsetWidth;
      _ < E.scrollLeft ? (U = E.scrollTo) == null || U.call(E, { left: _ - un, behavior: h }) : A > E.scrollLeft + E.clientWidth && ((F = E.scrollTo) == null || F.call(E, { left: A + un - E.clientWidth, behavior: h }));
    }
    let w;
    return $t(() => {
      p("auto"), N(), typeof ResizeObserver < "u" && g.value && (w = new ResizeObserver(N), w.observe(g.value));
    }), xn(() => w == null ? void 0 : w.disconnect()), Ue(
      () => n.modelValue,
      () => p("smooth"),
      { flush: "post" }
    ), Ue(() => n.categories, N, { flush: "post" }), Ue(
      () => n.loading,
      () => {
        p("auto"), N();
      },
      { flush: "post" }
    ), (h, E) => (C(), I("div", {
      ref_key: "root",
      ref: g,
      class: ae([
        "gs-filter",
        `gs-filter--${e.variant}`,
        { "gs-filter--fade-start": y.value, "gs-filter--fade-end": m.value }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: N
    }, [
      e.loading ? (C(!0), I(he, { key: 0 }, me(f.value, (x) => (C(), I("span", {
        key: x.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        le(h.$slots, "icon", {
          category: x,
          active: !1
        }, void 0, !0),
        $("span", Aa, j(x.title), 1)
      ]))), 128)) : (C(!0), I(he, { key: 1 }, me(e.categories, (x) => {
        var _;
        return C(), I("button", {
          key: x.value,
          type: "button",
          class: ae([
            "gs-filter__option",
            { "gs-filter__option--active": x.value === e.modelValue }
          ]),
          style: pe(
            x.activeColor ? { "--gs-filter-active-bg": x.activeColor } : void 0
          ),
          disabled: x.disabled,
          "aria-pressed": x.value === e.modelValue,
          "aria-haspopup": x.date ? "dialog" : void 0,
          "aria-expanded": x.date ? ((_ = a.value) == null ? void 0 : _.value) === x.value : void 0,
          onClick: (A) => i(x, A)
        }, [
          le(h.$slots, "icon", {
            category: x,
            active: x.value === e.modelValue
          }, () => [
            x.date ? (C(), J(Vt, {
              key: 0,
              icon: x.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : Q("", !0)
          ], !0),
          $("span", Ca, j(x.title), 1)
        ], 14, La);
      }), 128)),
      u.value ? (C(), J(Nn, {
        key: 2,
        modelValue: s.value,
        "onUpdate:modelValue": E[0] || (E[0] = (x) => s.value = x),
        target: o.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: M(() => {
          var x;
          return [
            W(Gn, {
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
      }, 8, ["modelValue", "target"])) : Q("", !0)
    ], 42, Na));
  }
}), Ba = /* @__PURE__ */ ne(Sa, [["__scopeId", "data-v-cff3e71d"]]), Pa = Z({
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
}), Oa = { class: "gs-tabs" }, Ia = ["disabled", "onClick"];
function Ha(e, t, n, r, i, a) {
  return C(), I("div", Oa, [
    (C(!0), I(he, null, me(e.tabs, (o, l) => (C(), I("button", {
      key: l,
      class: ae(["gs-tab", { active: e.modelValue === o.value }]),
      disabled: o.disabled,
      onClick: (u) => e.selectTab(o)
    }, j(o.label), 11, Ia))), 128))
  ]);
}
const Ra = /* @__PURE__ */ ne(Pa, [["render", Ha], ["__scopeId", "data-v-b020e60d"]]), Da = ["src"], ka = /* @__PURE__ */ Z({
  name: "GsTag",
  __name: "GsTag",
  props: {
    label: {},
    backgroundColor: { default: "pastel-green" },
    icon: { default: void 0 },
    bold: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, n = H(() => t.backgroundColor === "black" ? "var(--ui-white)" : "var(--ui-black)"), r = H(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "grey":
          return "var(--ui-black)";
        default:
          return "var(--ui-green)";
      }
    }), i = H(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-black)";
        case "grey":
          return "var(--grey-scale-200)";
        case "beige":
          return "var(--ui-beige)";
        case "emerald-green":
          return "var(--ui-emerald-green)";
        default:
          return "var(--project-pastel-green)";
      }
    });
    return (a, o) => (C(), I("div", {
      style: pe({
        backgroundColor: `${i.value}`,
        gap: e.label ? "4px" : "0"
      }),
      class: "gs-tag"
    }, [
      e.icon && e.icon.startsWith("mdi") ? (C(), J(Vt, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: pe({ color: r.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (C(), I("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Da)) : Q("", !0),
      $("span", {
        style: pe({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, j(e.label), 5)
    ], 4));
  }
}), Ma = /* @__PURE__ */ ne(ka, [["__scopeId", "data-v-6b4861a9"]]), Ua = /* @__PURE__ */ Z({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (C(), J(Vr, Le({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), rt({ _: 2 }, [
      me(t.$slots, (r, i) => ({
        name: i,
        fn: M((a) => [
          le(t.$slots, i, Tr(Nr(a ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Fa = /* @__PURE__ */ ne(Ua, [["__scopeId", "data-v-8b972813"]]), Ga = /* @__PURE__ */ Z({
  name: "GsDivider",
  __name: "GsDivider",
  props: {
    color: { default: "grey200" },
    length: { default: "100%" },
    thickness: { default: "thick" },
    margin: { default: "0" }
  },
  setup(e) {
    const t = e, n = H(() => {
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
    return (r, i) => (C(), I("hr", {
      style: pe({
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
}), $a = /* @__PURE__ */ ne(Ga, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var Ie = 9e15, Ce = 1e9, St = "0123456789abcdef", et = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", tt = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Bt = {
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
  minE: -Ie,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: Ie,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, $n, Ee, O = !0, ot = "[DecimalError] ", Ae = ot + "Invalid argument: ", Vn = ot + "Precision limit exceeded", jn = ot + "crypto unavailable", zn = "[object Decimal]", re = Math.floor, K = Math.pow, Va = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, ja = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, za = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, qn = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, fe = 1e7, P = 7, qa = 9007199254740991, Wa = et.length - 1, Pt = tt.length - 1, b = { toStringTag: zn };
b.absoluteValue = b.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), S(e);
};
b.ceil = function() {
  return S(new this.constructor(this), this.e + 1, 2);
};
b.clampedTo = b.clamp = function(e, t) {
  var n, r = this, i = r.constructor;
  if (e = new i(e), t = new i(t), !e.s || !t.s) return new i(NaN);
  if (e.gt(t)) throw Error(Ae + t);
  return n = r.cmp(e), n < 0 ? e : r.cmp(t) > 0 ? t : new i(r);
};
b.comparedTo = b.cmp = function(e) {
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
b.cosine = b.cos = function() {
  var e, t, n = this, r = n.constructor;
  return n.d ? n.d[0] ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + P, r.rounding = 1, n = Xa(r, Jn(r, n)), r.precision = e, r.rounding = t, S(Ee == 2 || Ee == 3 ? n.neg() : n, e, t, !0)) : new r(1) : new r(NaN);
};
b.cubeRoot = b.cbrt = function() {
  var e, t, n, r, i, a, o, l, u, s, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (O = !1, a = c.s * K(c.s * c, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = te(c.d), e = c.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? "0" : "00"), a = K(n, 1 / 3), e = re((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = "5e" + e : (n = a.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), r = new d(n), r.s = c.s) : r = new d(a.toString()), o = (e = d.precision) + 3; ; )
    if (l = r, u = l.times(l).times(l), s = u.plus(c), r = z(s.plus(c).times(l), s.plus(u), o + 2, 1), te(l.d).slice(0, o) === (n = te(r.d)).slice(0, o))
      if (n = n.slice(o - 3, o + 1), n == "9999" || !i && n == "4999") {
        if (!i && (S(l, e + 1, 0), l.times(l).times(l).eq(c))) {
          r = l;
          break;
        }
        o += 4, i = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (S(r, e + 1, 1), t = !r.times(r).times(r).eq(c));
        break;
      }
  return O = !0, S(r, e, d.rounding, t);
};
b.decimalPlaces = b.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - re(this.e / P)) * P, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
b.dividedBy = b.div = function(e) {
  return z(this, new this.constructor(e));
};
b.dividedToIntegerBy = b.divToInt = function(e) {
  var t = this, n = t.constructor;
  return S(z(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
b.equals = b.eq = function(e) {
  return this.cmp(e) === 0;
};
b.floor = function() {
  return S(new this.constructor(this), this.e + 1, 3);
};
b.greaterThan = b.gt = function(e) {
  return this.cmp(e) > 0;
};
b.greaterThanOrEqualTo = b.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
b.hyperbolicCosine = b.cosh = function() {
  var e, t, n, r, i, a = this, o = a.constructor, l = new o(1);
  if (!a.isFinite()) return new o(a.s ? 1 / 0 : NaN);
  if (a.isZero()) return l;
  n = o.precision, r = o.rounding, o.precision = n + Math.max(a.e, a.sd()) + 4, o.rounding = 1, i = a.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / lt(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = He(o, 1, a.times(t), new o(1), !0);
  for (var u, s = e, c = new o(8); s--; )
    u = a.times(a), a = l.minus(u.times(c.minus(u.times(c))));
  return S(a, o.precision = n, o.rounding = r, !0);
};
b.hyperbolicSine = b.sinh = function() {
  var e, t, n, r, i = this, a = i.constructor;
  if (!i.isFinite() || i.isZero()) return new a(i);
  if (t = a.precision, n = a.rounding, a.precision = t + Math.max(i.e, i.sd()) + 4, a.rounding = 1, r = i.d.length, r < 3)
    i = He(a, 2, i, i, !0);
  else {
    e = 1.4 * Math.sqrt(r), e = e > 16 ? 16 : e | 0, i = i.times(1 / lt(5, e)), i = He(a, 2, i, i, !0);
    for (var o, l = new a(5), u = new a(16), s = new a(20); e--; )
      o = i.times(i), i = i.times(l.plus(o.times(u.times(o).plus(s))));
  }
  return a.precision = t, a.rounding = n, S(i, t, n, !0);
};
b.hyperbolicTangent = b.tanh = function() {
  var e, t, n = this, r = n.constructor;
  return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 7, r.rounding = 1, z(n.sinh(), n.cosh(), r.precision = e, r.rounding = t)) : new r(n.s);
};
b.inverseCosine = b.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), r = t.precision, i = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? ge(t, r, i) : new t(0) : new t(NaN) : e.isZero() ? ge(t, r + 4, i).times(0.5) : (t.precision = r + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = r, t.rounding = i, e.times(2));
};
b.inverseHyperbolicCosine = b.acosh = function() {
  var e, t, n = this, r = n.constructor;
  return n.lte(1) ? new r(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, r.rounding = 1, O = !1, n = n.times(n).minus(1).sqrt().plus(n), O = !0, r.precision = e, r.rounding = t, n.ln()) : new r(n);
};
b.inverseHyperbolicSine = b.asinh = function() {
  var e, t, n = this, r = n.constructor;
  return !n.isFinite() || n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, r.rounding = 1, O = !1, n = n.times(n).plus(1).sqrt().plus(n), O = !0, r.precision = e, r.rounding = t, n.ln());
};
b.inverseHyperbolicTangent = b.atanh = function() {
  var e, t, n, r, i = this, a = i.constructor;
  return i.isFinite() ? i.e >= 0 ? new a(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = a.precision, t = a.rounding, r = i.sd(), Math.max(r, e) < 2 * -i.e - 1 ? S(new a(i), e, t, !0) : (a.precision = n = r - i.e, i = z(i.plus(1), new a(1).minus(i), n + e, 1), a.precision = e + 4, a.rounding = 1, i = i.ln(), a.precision = e, a.rounding = t, i.times(0.5))) : new a(NaN);
};
b.inverseSine = b.asin = function() {
  var e, t, n, r, i = this, a = i.constructor;
  return i.isZero() ? new a(i) : (t = i.abs().cmp(1), n = a.precision, r = a.rounding, t !== -1 ? t === 0 ? (e = ge(a, n + 4, r).times(0.5), e.s = i.s, e) : new a(NaN) : (a.precision = n + 6, a.rounding = 1, i = i.div(new a(1).minus(i.times(i)).sqrt().plus(1)).atan(), a.precision = n, a.rounding = r, i.times(2)));
};
b.inverseTangent = b.atan = function() {
  var e, t, n, r, i, a, o, l, u, s = this, c = s.constructor, d = c.precision, f = c.rounding;
  if (s.isFinite()) {
    if (s.isZero())
      return new c(s);
    if (s.abs().eq(1) && d + 4 <= Pt)
      return o = ge(c, d + 4, f).times(0.25), o.s = s.s, o;
  } else {
    if (!s.s) return new c(NaN);
    if (d + 4 <= Pt)
      return o = ge(c, d + 4, f).times(0.5), o.s = s.s, o;
  }
  for (c.precision = l = d + 10, c.rounding = 1, n = Math.min(28, l / P + 2 | 0), e = n; e; --e) s = s.div(s.times(s).plus(1).sqrt().plus(1));
  for (O = !1, t = Math.ceil(l / P), r = 1, u = s.times(s), o = new c(s), i = s; e !== -1; )
    if (i = i.times(u), a = o.minus(i.div(r += 2)), i = i.times(u), o = a.plus(i.div(r += 2)), o.d[t] !== void 0) for (e = t; o.d[e] === a.d[e] && e--; ) ;
  return n && (o = o.times(2 << n - 1)), O = !0, S(o, c.precision = d, c.rounding = f, !0);
};
b.isFinite = function() {
  return !!this.d;
};
b.isInteger = b.isInt = function() {
  return !!this.d && re(this.e / P) > this.d.length - 2;
};
b.isNaN = function() {
  return !this.s;
};
b.isNegative = b.isNeg = function() {
  return this.s < 0;
};
b.isPositive = b.isPos = function() {
  return this.s > 0;
};
b.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
b.lessThan = b.lt = function(e) {
  return this.cmp(e) < 0;
};
b.lessThanOrEqualTo = b.lte = function(e) {
  return this.cmp(e) < 1;
};
b.logarithm = b.log = function(e) {
  var t, n, r, i, a, o, l, u, s = this, c = s.constructor, d = c.precision, f = c.rounding, g = 5;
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
  if (O = !1, l = d + g, o = Ne(s, l), r = t ? nt(c, l + 10) : Ne(e, l), u = z(o, r, l, 1), $e(u.d, i = d, f))
    do
      if (l += 10, o = Ne(s, l), r = t ? nt(c, l + 10) : Ne(e, l), u = z(o, r, l, 1), !a) {
        +te(u.d).slice(i + 1, i + 15) + 1 == 1e14 && (u = S(u, d + 1, 0));
        break;
      }
    while ($e(u.d, i += 10, f));
  return O = !0, S(u, d, f);
};
b.minus = b.sub = function(e) {
  var t, n, r, i, a, o, l, u, s, c, d, f, g = this, y = g.constructor;
  if (e = new y(e), !g.d || !e.d)
    return !g.s || !e.s ? e = new y(NaN) : g.d ? e.s = -e.s : e = new y(e.d || g.s !== e.s ? g : NaN), e;
  if (g.s != e.s)
    return e.s = -e.s, g.plus(e);
  if (s = g.d, f = e.d, l = y.precision, u = y.rounding, !s[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (s[0]) e = new y(g);
    else return new y(u === 3 ? -0 : 0);
    return O ? S(e, l, u) : e;
  }
  if (n = re(e.e / P), c = re(g.e / P), s = s.slice(), a = c - n, a) {
    for (d = a < 0, d ? (t = s, a = -a, o = f.length) : (t = f, n = c, o = s.length), r = Math.max(Math.ceil(l / P), o) + 2, a > r && (a = r, t.length = 1), t.reverse(), r = a; r--; ) t.push(0);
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
      for (i = r; i && s[--i] === 0; ) s[i] = fe - 1;
      --s[i], s[r] += fe;
    }
    s[r] -= f[r];
  }
  for (; s[--o] === 0; ) s.pop();
  for (; s[0] === 0; s.shift()) --n;
  return s[0] ? (e.d = s, e.e = st(s, n), O ? S(e, l, u) : e) : new y(u === 3 ? -0 : 0);
};
b.modulo = b.mod = function(e) {
  var t, n = this, r = n.constructor;
  return e = new r(e), !n.d || !e.s || e.d && !e.d[0] ? new r(NaN) : !e.d || n.d && !n.d[0] ? S(new r(n), r.precision, r.rounding) : (O = !1, r.modulo == 9 ? (t = z(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = z(n, e, 0, r.modulo, 1), t = t.times(e), O = !0, n.minus(t));
};
b.naturalExponential = b.exp = function() {
  return Ot(this);
};
b.naturalLogarithm = b.ln = function() {
  return Ne(this);
};
b.negated = b.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, S(e);
};
b.plus = b.add = function(e) {
  var t, n, r, i, a, o, l, u, s, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (s = d.d, c = e.d, l = f.precision, u = f.rounding, !s[0] || !c[0])
    return c[0] || (e = new f(d)), O ? S(e, l, u) : e;
  if (a = re(d.e / P), r = re(e.e / P), s = s.slice(), i = a - r, i) {
    for (i < 0 ? (n = s, i = -i, o = c.length) : (n = c, r = a, o = s.length), a = Math.ceil(l / P), o = a > o ? a + 1 : o + 1, i > o && (i = o, n.length = 1), n.reverse(); i--; ) n.push(0);
    n.reverse();
  }
  for (o = s.length, i = c.length, o - i < 0 && (i = o, n = c, c = s, s = n), t = 0; i; )
    t = (s[--i] = s[i] + c[i] + t) / fe | 0, s[i] %= fe;
  for (t && (s.unshift(t), ++r), o = s.length; s[--o] == 0; ) s.pop();
  return e.d = s, e.e = st(s, r), O ? S(e, l, u) : e;
};
b.precision = b.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ae + e);
  return n.d ? (t = Wn(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
b.round = function() {
  var e = this, t = e.constructor;
  return S(new t(e), e.e + 1, t.rounding);
};
b.sine = b.sin = function() {
  var e, t, n = this, r = n.constructor;
  return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + P, r.rounding = 1, n = Ya(r, Jn(r, n)), r.precision = e, r.rounding = t, S(Ee > 2 ? n.neg() : n, e, t, !0)) : new r(NaN);
};
b.squareRoot = b.sqrt = function() {
  var e, t, n, r, i, a, o = this, l = o.d, u = o.e, s = o.s, c = o.constructor;
  if (s !== 1 || !l || !l[0])
    return new c(!s || s < 0 && (!l || l[0]) ? NaN : l ? o : 1 / 0);
  for (O = !1, s = Math.sqrt(+o), s == 0 || s == 1 / 0 ? (t = te(l), (t.length + u) % 2 == 0 && (t += "0"), s = Math.sqrt(t), u = re((u + 1) / 2) - (u < 0 || u % 2), s == 1 / 0 ? t = "5e" + u : (t = s.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), r = new c(t)) : r = new c(s.toString()), n = (u = c.precision) + 3; ; )
    if (a = r, r = a.plus(z(o, a, n + 2, 1)).times(0.5), te(a.d).slice(0, n) === (t = te(r.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !i && t == "4999") {
        if (!i && (S(a, u + 1, 0), a.times(a).eq(o))) {
          r = a;
          break;
        }
        n += 4, i = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (S(r, u + 1, 1), e = !r.times(r).eq(o));
        break;
      }
  return O = !0, S(r, u, c.rounding, e);
};
b.tangent = b.tan = function() {
  var e, t, n = this, r = n.constructor;
  return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 10, r.rounding = 1, n = n.sin(), n.s = 1, n = z(n, new r(1).minus(n.times(n)).sqrt(), e + 10, 0), r.precision = e, r.rounding = t, S(Ee == 2 || Ee == 4 ? n.neg() : n, e, t, !0)) : new r(NaN);
};
b.times = b.mul = function(e) {
  var t, n, r, i, a, o, l, u, s, c = this, d = c.constructor, f = c.d, g = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !g || !g[0])
    return new d(!e.s || f && !f[0] && !g || g && !g[0] && !f ? NaN : !f || !g ? e.s / 0 : e.s * 0);
  for (n = re(c.e / P) + re(e.e / P), u = f.length, s = g.length, u < s && (a = f, f = g, g = a, o = u, u = s, s = o), a = [], o = u + s, r = o; r--; ) a.push(0);
  for (r = s; --r >= 0; ) {
    for (t = 0, i = u + r; i > r; )
      l = a[i] + g[r] * f[i - r - 1] + t, a[i--] = l % fe | 0, t = l / fe | 0;
    a[i] = (a[i] + t) % fe | 0;
  }
  for (; !a[--o]; ) a.pop();
  return t ? ++n : a.shift(), e.d = a, e.e = st(a, n), O ? S(e, d.precision, d.rounding) : e;
};
b.toBinary = function(e, t) {
  return jt(this, 2, e, t);
};
b.toDecimalPlaces = b.toDP = function(e, t) {
  var n = this, r = n.constructor;
  return n = new r(n), e === void 0 ? n : (oe(e, 0, Ce), t === void 0 ? t = r.rounding : oe(t, 0, 8), S(n, e + n.e + 1, t));
};
b.toExponential = function(e, t) {
  var n, r = this, i = r.constructor;
  return e === void 0 ? n = ve(r, !0) : (oe(e, 0, Ce), t === void 0 ? t = i.rounding : oe(t, 0, 8), r = S(new i(r), e + 1, t), n = ve(r, !0, e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
b.toFixed = function(e, t) {
  var n, r, i = this, a = i.constructor;
  return e === void 0 ? n = ve(i) : (oe(e, 0, Ce), t === void 0 ? t = a.rounding : oe(t, 0, 8), r = S(new a(i), e + i.e + 1, t), n = ve(r, !1, e + r.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
b.toFraction = function(e) {
  var t, n, r, i, a, o, l, u, s, c, d, f, g = this, y = g.d, m = g.constructor;
  if (!y) return new m(g);
  if (s = n = new m(1), r = u = new m(0), t = new m(r), a = t.e = Wn(y) - g.e - 1, o = a % P, t.d[0] = K(10, o < 0 ? P + o : o), e == null)
    e = a > 0 ? t : s;
  else {
    if (l = new m(e), !l.isInt() || l.lt(s)) throw Error(Ae + l);
    e = l.gt(t) ? a > 0 ? t : s : l;
  }
  for (O = !1, l = new m(te(y)), c = m.precision, m.precision = a = y.length * P * 2; d = z(l, t, 0, 1, 1), i = n.plus(d.times(r)), i.cmp(e) != 1; )
    n = r, r = i, i = s, s = u.plus(d.times(i)), u = i, i = t, t = l.minus(d.times(i)), l = i;
  return i = z(e.minus(n), r, 0, 1, 1), u = u.plus(i.times(s)), n = n.plus(i.times(r)), u.s = s.s = g.s, f = z(s, r, a, 1).minus(g).abs().cmp(z(u, n, a, 1).minus(g).abs()) < 1 ? [s, r] : [u, n], m.precision = c, O = !0, f;
};
b.toHexadecimal = b.toHex = function(e, t) {
  return jt(this, 16, e, t);
};
b.toNearest = function(e, t) {
  var n = this, r = n.constructor;
  if (n = new r(n), e == null) {
    if (!n.d) return n;
    e = new r(1), t = r.rounding;
  } else {
    if (e = new r(e), t === void 0 ? t = r.rounding : oe(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (O = !1, n = z(n, e, 0, t, 1).times(e), O = !0, S(n)) : (e.s = n.s, n = e), n;
};
b.toNumber = function() {
  return +this;
};
b.toOctal = function(e, t) {
  return jt(this, 8, e, t);
};
b.toPower = b.pow = function(e) {
  var t, n, r, i, a, o, l = this, u = l.constructor, s = +(e = new u(e));
  if (!l.d || !e.d || !l.d[0] || !e.d[0]) return new u(K(+l, s));
  if (l = new u(l), l.eq(1)) return l;
  if (r = u.precision, a = u.rounding, e.eq(1)) return S(l, r, a);
  if (t = re(e.e / P), t >= e.d.length - 1 && (n = s < 0 ? -s : s) <= qa)
    return i = Xn(u, l, n, r), e.s < 0 ? new u(1).div(i) : S(i, r, a);
  if (o = l.s, o < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (o = 1), l.e == 0 && l.d[0] == 1 && l.d.length == 1)
      return l.s = o, l;
  }
  return n = K(+l, s), t = n == 0 || !isFinite(n) ? re(s * (Math.log("0." + te(l.d)) / Math.LN10 + l.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? o / 0 : 0) : (O = !1, u.rounding = l.s = 1, n = Math.min(12, (t + "").length), i = Ot(e.times(Ne(l, r + n)), r), i.d && (i = S(i, r + 5, 1), $e(i.d, r, a) && (t = r + 10, i = S(Ot(e.times(Ne(l, t + n)), t), t + 5, 1), +te(i.d).slice(r + 1, r + 15) + 1 == 1e14 && (i = S(i, r + 1, 0)))), i.s = o, O = !0, u.rounding = a, S(i, r, a));
};
b.toPrecision = function(e, t) {
  var n, r = this, i = r.constructor;
  return e === void 0 ? n = ve(r, r.e <= i.toExpNeg || r.e >= i.toExpPos) : (oe(e, 1, Ce), t === void 0 ? t = i.rounding : oe(t, 0, 8), r = S(new i(r), e, t), n = ve(r, e <= r.e || r.e <= i.toExpNeg, e)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
b.toSignificantDigits = b.toSD = function(e, t) {
  var n = this, r = n.constructor;
  return e === void 0 ? (e = r.precision, t = r.rounding) : (oe(e, 1, Ce), t === void 0 ? t = r.rounding : oe(t, 0, 8)), S(new r(n), e, t);
};
b.toString = function() {
  var e = this, t = e.constructor, n = ve(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
b.truncated = b.trunc = function() {
  return S(new this.constructor(this), this.e + 1, 1);
};
b.valueOf = b.toJSON = function() {
  var e = this, t = e.constructor, n = ve(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function te(e) {
  var t, n, r, i = e.length - 1, a = "", o = e[0];
  if (i > 0) {
    for (a += o, t = 1; t < i; t++)
      r = e[t] + "", n = P - r.length, n && (a += Te(n)), a += r;
    o = e[t], r = o + "", n = P - r.length, n && (a += Te(n));
  } else if (o === 0)
    return "0";
  for (; o % 10 === 0; ) o /= 10;
  return a + o;
}
function oe(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(Ae + e);
}
function $e(e, t, n, r) {
  var i, a, o, l;
  for (a = e[0]; a >= 10; a /= 10) --t;
  return --t < 0 ? (t += P, i = 0) : (i = Math.ceil((t + 1) / P), t %= P), a = K(10, P - t), l = e[i] % a | 0, r == null ? t < 3 ? (t == 0 ? l = l / 100 | 0 : t == 1 && (l = l / 10 | 0), o = n < 4 && l == 99999 || n > 3 && l == 49999 || l == 5e4 || l == 0) : o = (n < 4 && l + 1 == a || n > 3 && l + 1 == a / 2) && (e[i + 1] / a / 100 | 0) == K(10, t - 2) - 1 || (l == a / 2 || l == 0) && (e[i + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? l = l / 1e3 | 0 : t == 1 ? l = l / 100 | 0 : t == 2 && (l = l / 10 | 0), o = (r || n < 4) && l == 9999 || !r && n > 3 && l == 4999) : o = ((r || n < 4) && l + 1 == a || !r && n > 3 && l + 1 == a / 2) && (e[i + 1] / a / 1e3 | 0) == K(10, t - 3) - 1, o;
}
function Ze(e, t, n) {
  for (var r, i = [0], a, o = 0, l = e.length; o < l; ) {
    for (a = i.length; a--; ) i[a] *= t;
    for (i[0] += St.indexOf(e.charAt(o++)), r = 0; r < i.length; r++)
      i[r] > n - 1 && (i[r + 1] === void 0 && (i[r + 1] = 0), i[r + 1] += i[r] / n | 0, i[r] %= n);
  }
  return i.reverse();
}
function Xa(e, t) {
  var n, r, i;
  if (t.isZero()) return t;
  r = t.d.length, r < 32 ? (n = Math.ceil(r / 3), i = (1 / lt(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = He(e, 1, t.times(i), new e(1));
  for (var a = n; a--; ) {
    var o = t.times(t);
    t = o.times(o).minus(o).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var z = /* @__PURE__ */ function() {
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
    var s, c, d, f, g, y, m, N, p, w, h, E, x, _, A, U, F, q, V, v, T = r.constructor, L = r.s == i.s ? 1 : -1, B = r.d, R = i.d;
    if (!B || !B[0] || !R || !R[0])
      return new T(
        // Return NaN if either NaN, or both Infinity or 0.
        !r.s || !i.s || (B ? R && B[0] == R[0] : !R) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          B && B[0] == 0 || !R ? L * 0 : L / 0
        )
      );
    for (u ? (g = 1, c = r.e - i.e) : (u = fe, g = P, c = re(r.e / g) - re(i.e / g)), V = R.length, F = B.length, p = new T(L), w = p.d = [], d = 0; R[d] == (B[d] || 0); d++) ;
    if (R[d] > (B[d] || 0) && c--, a == null ? (_ = a = T.precision, o = T.rounding) : l ? _ = a + (r.e - i.e) + 1 : _ = a, _ < 0)
      w.push(1), y = !0;
    else {
      if (_ = _ / g + 2 | 0, d = 0, V == 1) {
        for (f = 0, R = R[0], _++; (d < F || f) && _--; d++)
          A = f * u + (B[d] || 0), w[d] = A / R | 0, f = A % R | 0;
        y = f || d < F;
      } else {
        for (f = u / (R[0] + 1) | 0, f > 1 && (R = e(R, f, u), B = e(B, f, u), V = R.length, F = B.length), U = V, h = B.slice(0, V), E = h.length; E < V; ) h[E++] = 0;
        v = R.slice(), v.unshift(0), q = R[0], R[1] >= u / 2 && ++q;
        do
          f = 0, s = t(R, h, V, E), s < 0 ? (x = h[0], V != E && (x = x * u + (h[1] || 0)), f = x / q | 0, f > 1 ? (f >= u && (f = u - 1), m = e(R, f, u), N = m.length, E = h.length, s = t(m, h, N, E), s == 1 && (f--, n(m, V < N ? v : R, N, u))) : (f == 0 && (s = f = 1), m = R.slice()), N = m.length, N < E && m.unshift(0), n(h, m, E, u), s == -1 && (E = h.length, s = t(R, h, V, E), s < 1 && (f++, n(h, V < E ? v : R, E, u))), E = h.length) : s === 0 && (f++, h = [0]), w[d++] = f, s && h[0] ? h[E++] = B[U] || 0 : (h = [B[U]], E = 1);
        while ((U++ < F || h[0] !== void 0) && _--);
        y = h[0] !== void 0;
      }
      w[0] || w.shift();
    }
    if (g == 1)
      p.e = c, $n = y;
    else {
      for (d = 1, f = w[0]; f >= 10; f /= 10) d++;
      p.e = d + c * g - 1, S(p, l ? a + p.e + 1 : a, o, y);
    }
    return p;
  };
}();
function S(e, t, n, r) {
  var i, a, o, l, u, s, c, d, f, g = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (i = 1, l = d[0]; l >= 10; l /= 10) i++;
    if (a = t - i, a < 0)
      a += P, o = t, c = d[f = 0], u = c / K(10, i - o - 1) % 10 | 0;
    else if (f = Math.ceil((a + 1) / P), l = d.length, f >= l)
      if (r) {
        for (; l++ <= f; ) d.push(0);
        c = u = 0, i = 1, a %= P, o = a - P + 1;
      } else
        break e;
    else {
      for (c = l = d[f], i = 1; l >= 10; l /= 10) i++;
      a %= P, o = a - P + i, u = o < 0 ? 0 : c / K(10, i - o - 1) % 10 | 0;
    }
    if (r = r || t < 0 || d[f + 1] !== void 0 || (o < 0 ? c : c % K(10, i - o - 1)), s = n < 4 ? (u || r) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || r || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (a > 0 ? o > 0 ? c / K(10, i - o) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, s ? (t -= e.e + 1, d[0] = K(10, (P - t % P) % P), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (a == 0 ? (d.length = f, l = 1, f--) : (d.length = f + 1, l = K(10, P - a), d[f] = o > 0 ? (c / K(10, i - o) % K(10, o) | 0) * l : 0), s)
      for (; ; )
        if (f == 0) {
          for (a = 1, o = d[0]; o >= 10; o /= 10) a++;
          for (o = d[0] += l, l = 1; o >= 10; o /= 10) l++;
          a != l && (e.e++, d[0] == fe && (d[0] = 1));
          break;
        } else {
          if (d[f] += l, d[f] != fe) break;
          d[f--] = 0, l = 1;
        }
    for (a = d.length; d[--a] === 0; ) d.pop();
  }
  return O && (e.e > g.maxE ? (e.d = null, e.e = NaN) : e.e < g.minE && (e.e = 0, e.d = [0])), e;
}
function ve(e, t, n) {
  if (!e.isFinite()) return Yn(e);
  var r, i = e.e, a = te(e.d), o = a.length;
  return t ? (n && (r = n - o) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Te(r) : o > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (a = "0." + Te(-i - 1) + a, n && (r = n - o) > 0 && (a += Te(r))) : i >= o ? (a += Te(i + 1 - o), n && (r = n - i - 1) > 0 && (a = a + "." + Te(r))) : ((r = i + 1) < o && (a = a.slice(0, r) + "." + a.slice(r)), n && (r = n - o) > 0 && (i + 1 === o && (a += "."), a += Te(r))), a;
}
function st(e, t) {
  var n = e[0];
  for (t *= P; n >= 10; n /= 10) t++;
  return t;
}
function nt(e, t, n) {
  if (t > Wa)
    throw O = !0, n && (e.precision = n), Error(Vn);
  return S(new e(et), t, 1, !0);
}
function ge(e, t, n) {
  if (t > Pt) throw Error(Vn);
  return S(new e(tt), t, n, !0);
}
function Wn(e) {
  var t = e.length - 1, n = t * P + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function Te(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function Xn(e, t, n, r) {
  var i, a = new e(1), o = Math.ceil(r / P + 4);
  for (O = !1; ; ) {
    if (n % 2 && (a = a.times(t), dn(a.d, o) && (i = !0)), n = re(n / 2), n === 0) {
      n = a.d.length - 1, i && a.d[n] === 0 && ++a.d[n];
      break;
    }
    t = t.times(t), dn(t.d, o);
  }
  return O = !0, a;
}
function cn(e) {
  return e.d[e.d.length - 1] & 1;
}
function Zn(e, t, n) {
  for (var r, i, a = new e(t[0]), o = 0; ++o < t.length; ) {
    if (i = new e(t[o]), !i.s) {
      a = i;
      break;
    }
    r = a.cmp(i), (r === n || r === 0 && a.s === n) && (a = i);
  }
  return a;
}
function Ot(e, t) {
  var n, r, i, a, o, l, u, s = 0, c = 0, d = 0, f = e.constructor, g = f.rounding, y = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (O = !1, u = y) : u = t, l = new f(0.03125); e.e > -2; )
    e = e.times(l), d += 5;
  for (r = Math.log(K(2, d)) / Math.LN10 * 2 + 5 | 0, u += r, n = a = o = new f(1), f.precision = u; ; ) {
    if (a = S(a.times(e), u, 1), n = n.times(++c), l = o.plus(z(a, n, u, 1)), te(l.d).slice(0, u) === te(o.d).slice(0, u)) {
      for (i = d; i--; ) o = S(o.times(o), u, 1);
      if (t == null)
        if (s < 3 && $e(o.d, u - r, g, s))
          f.precision = u += 10, n = a = l = new f(1), c = 0, s++;
        else
          return S(o, f.precision = y, g, O = !0);
      else
        return f.precision = y, o;
    }
    o = l;
  }
}
function Ne(e, t) {
  var n, r, i, a, o, l, u, s, c, d, f, g = 1, y = 10, m = e, N = m.d, p = m.constructor, w = p.rounding, h = p.precision;
  if (m.s < 0 || !N || !N[0] || !m.e && N[0] == 1 && N.length == 1)
    return new p(N && !N[0] ? -1 / 0 : m.s != 1 ? NaN : N ? 0 : m);
  if (t == null ? (O = !1, c = h) : c = t, p.precision = c += y, n = te(N), r = n.charAt(0), Math.abs(a = m.e) < 15e14) {
    for (; r < 7 && r != 1 || r == 1 && n.charAt(1) > 3; )
      m = m.times(e), n = te(m.d), r = n.charAt(0), g++;
    a = m.e, r > 1 ? (m = new p("0." + n), a++) : m = new p(r + "." + n.slice(1));
  } else
    return s = nt(p, c + 2, h).times(a + ""), m = Ne(new p(r + "." + n.slice(1)), c - y).plus(s), p.precision = h, t == null ? S(m, h, w, O = !0) : m;
  for (d = m, u = o = m = z(m.minus(1), m.plus(1), c, 1), f = S(m.times(m), c, 1), i = 3; ; ) {
    if (o = S(o.times(f), c, 1), s = u.plus(z(o, new p(i), c, 1)), te(s.d).slice(0, c) === te(u.d).slice(0, c))
      if (u = u.times(2), a !== 0 && (u = u.plus(nt(p, c + 2, h).times(a + ""))), u = z(u, new p(g), c, 1), t == null)
        if ($e(u.d, c - y, w, l))
          p.precision = c += y, s = o = m = z(d.minus(1), d.plus(1), c, 1), f = S(m.times(m), c, 1), i = l = 1;
        else
          return S(u, p.precision = h, w, O = !0);
      else
        return p.precision = h, u;
    u = s, i += 2;
  }
}
function Yn(e) {
  return String(e.s * e.s / 0);
}
function Ye(e, t) {
  var n, r, i;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r), n += +t.slice(r + 1), t = t.substring(0, r)) : n < 0 && (n = t.length), r = 0; t.charCodeAt(r) === 48; r++) ;
  for (i = t.length; t.charCodeAt(i - 1) === 48; --i) ;
  if (t = t.slice(r, i), t) {
    if (i -= r, e.e = n = n - r - 1, e.d = [], r = (n + 1) % P, n < 0 && (r += P), r < i) {
      for (r && e.d.push(+t.slice(0, r)), i -= P; r < i; ) e.d.push(+t.slice(r, r += P));
      t = t.slice(r), r = P - t.length;
    } else
      r -= i;
    for (; r--; ) t += "0";
    e.d.push(+t), O && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function Za(e, t) {
  var n, r, i, a, o, l, u, s, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), qn.test(t)) return Ye(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (ja.test(t))
    n = 16, t = t.toLowerCase();
  else if (Va.test(t))
    n = 2;
  else if (za.test(t))
    n = 8;
  else
    throw Error(Ae + t);
  for (a = t.search(/p/i), a > 0 ? (u = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), o = a >= 0, r = e.constructor, o && (t = t.replace(".", ""), l = t.length, a = l - a, i = Xn(r, new r(n), a, a * 2)), s = Ze(t, n, fe), c = s.length - 1, a = c; s[a] === 0; --a) s.pop();
  return a < 0 ? new r(e.s * 0) : (e.e = st(s, c), e.d = s, O = !1, o && (e = z(e, i, l * 4)), u && (e = e.times(Math.abs(u) < 54 ? K(2, u) : Ve.pow(2, u))), O = !0, e);
}
function Ya(e, t) {
  var n, r = t.d.length;
  if (r < 3)
    return t.isZero() ? t : He(e, 2, t, t);
  n = 1.4 * Math.sqrt(r), n = n > 16 ? 16 : n | 0, t = t.times(1 / lt(5, n)), t = He(e, 2, t, t);
  for (var i, a = new e(5), o = new e(16), l = new e(20); n--; )
    i = t.times(t), t = t.times(a.plus(i.times(o.times(i).minus(l))));
  return t;
}
function He(e, t, n, r, i) {
  var a, o, l, u, s = e.precision, c = Math.ceil(s / P);
  for (O = !1, u = n.times(n), l = new e(r); ; ) {
    if (o = z(l.times(u), new e(t++ * t++), s, 1), l = i ? r.plus(o) : r.minus(o), r = z(o.times(u), new e(t++ * t++), s, 1), o = l.plus(r), o.d[c] !== void 0) {
      for (a = c; o.d[a] === l.d[a] && a--; ) ;
      if (a == -1) break;
    }
    a = l, l = r, r = o, o = a;
  }
  return O = !0, o.d.length = c + 1, o;
}
function lt(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function Jn(e, t) {
  var n, r = t.s < 0, i = ge(e, e.precision, 1), a = i.times(0.5);
  if (t = t.abs(), t.lte(a))
    return Ee = r ? 4 : 1, t;
  if (n = t.divToInt(i), n.isZero())
    Ee = r ? 3 : 2;
  else {
    if (t = t.minus(n.times(i)), t.lte(a))
      return Ee = cn(n) ? r ? 2 : 3 : r ? 4 : 1, t;
    Ee = cn(n) ? r ? 1 : 4 : r ? 3 : 2;
  }
  return t.minus(i).abs();
}
function jt(e, t, n, r) {
  var i, a, o, l, u, s, c, d, f, g = e.constructor, y = n !== void 0;
  if (y ? (oe(n, 1, Ce), r === void 0 ? r = g.rounding : oe(r, 0, 8)) : (n = g.precision, r = g.rounding), !e.isFinite())
    c = Yn(e);
  else {
    for (c = ve(e), o = c.indexOf("."), y ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, o >= 0 && (c = c.replace(".", ""), f = new g(1), f.e = c.length - o, f.d = Ze(ve(f), 10, i), f.e = f.d.length), d = Ze(c, 10, i), a = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = y ? "0p+0" : "0";
    else {
      if (o < 0 ? a-- : (e = new g(e), e.d = d, e.e = a, e = z(e, f, n, r, 0, i), d = e.d, a = e.e, s = $n), o = d[n], l = i / 2, s = s || d[n + 1] !== void 0, s = r < 4 ? (o !== void 0 || s) && (r === 0 || r === (e.s < 0 ? 3 : 2)) : o > l || o === l && (r === 4 || s || r === 6 && d[n - 1] & 1 || r === (e.s < 0 ? 8 : 7)), d.length = n, s)
        for (; ++d[--n] > i - 1; )
          d[n] = 0, n || (++a, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (o = 0, c = ""; o < u; o++) c += St.charAt(d[o]);
      if (y) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (o = t == 16 ? 4 : 3, --u; u % o; u++) c += "0";
            for (d = Ze(c, i, t), u = d.length; !d[u - 1]; --u) ;
            for (o = 1, c = "1."; o < u; o++) c += St.charAt(d[o]);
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
function dn(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function Ja(e) {
  return new this(e).abs();
}
function Ka(e) {
  return new this(e).acos();
}
function Qa(e) {
  return new this(e).acosh();
}
function eo(e, t) {
  return new this(e).plus(t);
}
function to(e) {
  return new this(e).asin();
}
function no(e) {
  return new this(e).asinh();
}
function ro(e) {
  return new this(e).atan();
}
function io(e) {
  return new this(e).atanh();
}
function ao(e, t) {
  e = new this(e), t = new this(t);
  var n, r = this.precision, i = this.rounding, a = r + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = ge(this, a, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? ge(this, r, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = ge(this, a, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, n = this.atan(z(e, t, a, 1)), t = ge(this, a, 1), this.precision = r, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(z(e, t, a, 1)), n;
}
function oo(e) {
  return new this(e).cbrt();
}
function so(e) {
  return S(e = new this(e), e.e + 1, 2);
}
function lo(e, t, n) {
  return new this(e).clamp(t, n);
}
function uo(e) {
  if (!e || typeof e != "object") throw Error(ot + "Object expected");
  var t, n, r, i = e.defaults === !0, a = [
    "precision",
    1,
    Ce,
    "rounding",
    0,
    8,
    "toExpNeg",
    -Ie,
    0,
    "toExpPos",
    0,
    Ie,
    "maxE",
    0,
    Ie,
    "minE",
    -Ie,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < a.length; t += 3)
    if (n = a[t], i && (this[n] = Bt[n]), (r = e[n]) !== void 0)
      if (re(r) === r && r >= a[t + 1] && r <= a[t + 2]) this[n] = r;
      else throw Error(Ae + n + ": " + r);
  if (n = "crypto", i && (this[n] = Bt[n]), (r = e[n]) !== void 0)
    if (r === !0 || r === !1 || r === 0 || r === 1)
      if (r)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(jn);
      else
        this[n] = !1;
    else
      throw Error(Ae + n + ": " + r);
  return this;
}
function co(e) {
  return new this(e).cos();
}
function fo(e) {
  return new this(e).cosh();
}
function Kn(e) {
  var t, n, r;
  function i(a) {
    var o, l, u, s = this;
    if (!(s instanceof i)) return new i(a);
    if (s.constructor = i, fn(a)) {
      s.s = a.s, O ? !a.d || a.e > i.maxE ? (s.e = NaN, s.d = null) : a.e < i.minE ? (s.e = 0, s.d = [0]) : (s.e = a.e, s.d = a.d.slice()) : (s.e = a.e, s.d = a.d ? a.d.slice() : a.d);
      return;
    }
    if (u = typeof a, u === "number") {
      if (a === 0) {
        s.s = 1 / a < 0 ? -1 : 1, s.e = 0, s.d = [0];
        return;
      }
      if (a < 0 ? (a = -a, s.s = -1) : s.s = 1, a === ~~a && a < 1e7) {
        for (o = 0, l = a; l >= 10; l /= 10) o++;
        O ? o > i.maxE ? (s.e = NaN, s.d = null) : o < i.minE ? (s.e = 0, s.d = [0]) : (s.e = o, s.d = [a]) : (s.e = o, s.d = [a]);
        return;
      }
      if (a * 0 !== 0) {
        a || (s.s = NaN), s.e = NaN, s.d = null;
        return;
      }
      return Ye(s, a.toString());
    }
    if (u === "string")
      return (l = a.charCodeAt(0)) === 45 ? (a = a.slice(1), s.s = -1) : (l === 43 && (a = a.slice(1)), s.s = 1), qn.test(a) ? Ye(s, a) : Za(s, a);
    if (u === "bigint")
      return a < 0 ? (a = -a, s.s = -1) : s.s = 1, Ye(s, a.toString());
    throw Error(Ae + a);
  }
  if (i.prototype = b, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = uo, i.clone = Kn, i.isDecimal = fn, i.abs = Ja, i.acos = Ka, i.acosh = Qa, i.add = eo, i.asin = to, i.asinh = no, i.atan = ro, i.atanh = io, i.atan2 = ao, i.cbrt = oo, i.ceil = so, i.clamp = lo, i.cos = co, i.cosh = fo, i.div = ho, i.exp = go, i.floor = po, i.hypot = mo, i.ln = vo, i.log = bo, i.log10 = Eo, i.log2 = _o, i.max = wo, i.min = yo, i.mod = xo, i.mul = To, i.pow = No, i.random = Ao, i.round = Lo, i.sign = Co, i.sin = So, i.sinh = Bo, i.sqrt = Po, i.sub = Oo, i.sum = Io, i.tan = Ho, i.tanh = Ro, i.trunc = Do, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (r = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < r.length; ) e.hasOwnProperty(n = r[t++]) || (e[n] = this[n]);
  return i.config(e), i;
}
function ho(e, t) {
  return new this(e).div(t);
}
function go(e) {
  return new this(e).exp();
}
function po(e) {
  return S(e = new this(e), e.e + 1, 3);
}
function mo() {
  var e, t, n = new this(0);
  for (O = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return O = !0, new this(1 / 0);
      n = t;
    }
  return O = !0, n.sqrt();
}
function fn(e) {
  return e instanceof Ve || e && e.toStringTag === zn || !1;
}
function vo(e) {
  return new this(e).ln();
}
function bo(e, t) {
  return new this(e).log(t);
}
function _o(e) {
  return new this(e).log(2);
}
function Eo(e) {
  return new this(e).log(10);
}
function wo() {
  return Zn(this, arguments, -1);
}
function yo() {
  return Zn(this, arguments, 1);
}
function xo(e, t) {
  return new this(e).mod(t);
}
function To(e, t) {
  return new this(e).mul(t);
}
function No(e, t) {
  return new this(e).pow(t);
}
function Ao(e) {
  var t, n, r, i, a = 0, o = new this(1), l = [];
  if (e === void 0 ? e = this.precision : oe(e, 1, Ce), r = Math.ceil(e / P), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(r)); a < r; )
        i = t[a], i >= 429e7 ? t[a] = crypto.getRandomValues(new Uint32Array(1))[0] : l[a++] = i % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(r *= 4); a < r; )
        i = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (l.push(i % 1e7), a += 4);
      a = r / 4;
    } else
      throw Error(jn);
  else for (; a < r; ) l[a++] = Math.random() * 1e7 | 0;
  for (r = l[--a], e %= P, r && e && (i = K(10, P - e), l[a] = (r / i | 0) * i); l[a] === 0; a--) l.pop();
  if (a < 0)
    n = 0, l = [0];
  else {
    for (n = -1; l[0] === 0; n -= P) l.shift();
    for (r = 1, i = l[0]; i >= 10; i /= 10) r++;
    r < P && (n -= P - r);
  }
  return o.e = n, o.d = l, o;
}
function Lo(e) {
  return S(e = new this(e), e.e + 1, this.rounding);
}
function Co(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function So(e) {
  return new this(e).sin();
}
function Bo(e) {
  return new this(e).sinh();
}
function Po(e) {
  return new this(e).sqrt();
}
function Oo(e, t) {
  return new this(e).sub(t);
}
function Io() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (O = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return O = !0, S(n, this.precision, this.rounding);
}
function Ho(e) {
  return new this(e).tan();
}
function Ro(e) {
  return new this(e).tanh();
}
function Do(e) {
  return S(e = new this(e), e.e + 1, 1);
}
b[Symbol.for("nodejs.util.inspect.custom")] = b.toString;
b[Symbol.toStringTag] = "Decimal";
var Ve = b.constructor = Kn(Bt);
et = new Ve(et);
tt = new Ve(tt);
var It = function(e, t) {
  return It = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (n[i] = r[i]);
  }, It(e, t);
};
function ut(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  It(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var G = function() {
  return G = Object.assign || function(t) {
    for (var n, r = 1, i = arguments.length; r < i; r++) {
      n = arguments[r];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
    }
    return t;
  }, G.apply(this, arguments);
};
function ko(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
  return n;
}
function bt(e, t, n) {
  if (arguments.length === 2) for (var r = 0, i = t.length, a; r < i; r++)
    (a || !(r in t)) && (a || (a = Array.prototype.slice.call(t, 0, r)), a[r] = t[r]);
  return e.concat(a || Array.prototype.slice.call(t));
}
function _t(e, t) {
  var n = t && t.cache ? t.cache : Vo, r = t && t.serializer ? t.serializer : $o, i = t && t.strategy ? t.strategy : Fo;
  return i(e, {
    cache: n,
    serializer: r
  });
}
function Mo(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function Uo(e, t, n, r) {
  var i = Mo(r) ? r : n(r), a = t.get(i);
  return typeof a > "u" && (a = e.call(this, r), t.set(i, a)), a;
}
function Qn(e, t, n) {
  var r = Array.prototype.slice.call(arguments, 3), i = n(r), a = t.get(i);
  return typeof a > "u" && (a = e.apply(this, r), t.set(i, a)), a;
}
function er(e, t, n, r, i) {
  return n.bind(t, e, r, i);
}
function Fo(e, t) {
  var n = e.length === 1 ? Uo : Qn;
  return er(e, this, n, t.cache.create(), t.serializer);
}
function Go(e, t) {
  return er(e, this, Qn, t.cache.create(), t.serializer);
}
var $o = function() {
  return JSON.stringify(arguments);
};
function zt() {
  this.cache = /* @__PURE__ */ Object.create(null);
}
zt.prototype.get = function(e) {
  return this.cache[e];
};
zt.prototype.set = function(e, t) {
  this.cache[e] = t;
};
var Vo = {
  create: function() {
    return new zt();
  }
}, Et = {
  variadic: Go
}, D;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(D || (D = {}));
var X;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(X || (X = {}));
var Re;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(Re || (Re = {}));
function hn(e) {
  return e.type === X.literal;
}
function jo(e) {
  return e.type === X.argument;
}
function tr(e) {
  return e.type === X.number;
}
function nr(e) {
  return e.type === X.date;
}
function rr(e) {
  return e.type === X.time;
}
function ir(e) {
  return e.type === X.select;
}
function ar(e) {
  return e.type === X.plural;
}
function zo(e) {
  return e.type === X.pound;
}
function or(e) {
  return e.type === X.tag;
}
function sr(e) {
  return !!(e && typeof e == "object" && e.type === Re.number);
}
function Ht(e) {
  return !!(e && typeof e == "object" && e.type === Re.dateTime);
}
var lr = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, qo = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function Wo(e) {
  var t = {};
  return e.replace(qo, function(n) {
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
var Xo = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function Zo(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(Xo).filter(function(f) {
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
function Yo(e) {
  return e.replace(/^(.*?)-/, "");
}
var gn = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, ur = /^(@+)?(\+|#+)?[rs]?$/g, Jo = /(\*)(0+)|(#+)(0+)|(0+)/g, cr = /^(0+)$/;
function pn(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(ur, function(n, r, i) {
    return typeof i != "string" ? (t.minimumSignificantDigits = r.length, t.maximumSignificantDigits = r.length) : i === "+" ? t.minimumSignificantDigits = r.length : r[0] === "#" ? t.maximumSignificantDigits = r.length : (t.minimumSignificantDigits = r.length, t.maximumSignificantDigits = r.length + (typeof i == "string" ? i.length : 0)), "";
  }), t;
}
function dr(e) {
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
function Ko(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !cr.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function mn(e) {
  var t = {}, n = dr(e);
  return n || t;
}
function Qo(e) {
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
        t.style = "unit", t.unit = Yo(i.options[0]);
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
        t = G(G(G({}, t), { notation: "scientific" }), i.options.reduce(function(u, s) {
          return G(G({}, u), mn(s));
        }, {}));
        continue;
      case "engineering":
        t = G(G(G({}, t), { notation: "engineering" }), i.options.reduce(function(u, s) {
          return G(G({}, u), mn(s));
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
        i.options[0].replace(Jo, function(u, s, c, d, f, g) {
          if (s)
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
    if (cr.test(i.stem)) {
      t.minimumIntegerDigits = i.stem.length;
      continue;
    }
    if (gn.test(i.stem)) {
      if (i.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      i.stem.replace(gn, function(u, s, c, d, f, g) {
        return c === "*" ? t.minimumFractionDigits = s.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && g ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + g.length) : (t.minimumFractionDigits = s.length, t.maximumFractionDigits = s.length), "";
      });
      var a = i.options[0];
      a === "w" ? t = G(G({}, t), { trailingZeroDisplay: "stripIfInteger" }) : a && (t = G(G({}, t), pn(a)));
      continue;
    }
    if (ur.test(i.stem)) {
      t = G(G({}, t), pn(i.stem));
      continue;
    }
    var o = dr(i.stem);
    o && (t = G(G({}, t), o));
    var l = Ko(i.stem);
    l && (t = G(G({}, t), l));
  }
  return t;
}
var qe = {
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
function es(e, t) {
  for (var n = "", r = 0; r < e.length; r++) {
    var i = e.charAt(r);
    if (i === "j") {
      for (var a = 0; r + 1 < e.length && e.charAt(r + 1) === i; )
        a++, r++;
      var o = 1 + (a & 1), l = a < 2 ? 1 : 3 + (a >> 1), u = "a", s = ts(t);
      for ((s == "H" || s == "k") && (l = 0); l-- > 0; )
        n += u;
      for (; o-- > 0; )
        n = s + n;
    } else i === "J" ? n += "H" : n += i;
  }
  return n;
}
function ts(e) {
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
  var i = qe[r || ""] || qe[n || ""] || qe["".concat(n, "-001")] || qe["001"];
  return i[0];
}
var wt, ns = new RegExp("^".concat(lr.source, "*")), rs = new RegExp("".concat(lr.source, "*$"));
function k(e, t) {
  return { start: e, end: t };
}
var is = !!String.prototype.startsWith && "_a".startsWith("a", 1), as = !!String.fromCodePoint, os = !!Object.fromEntries, ss = !!String.prototype.codePointAt, ls = !!String.prototype.trimStart, us = !!String.prototype.trimEnd, cs = !!Number.isSafeInteger, ds = cs ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Rt = !0;
try {
  var fs = hr("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Rt = ((wt = fs.exec("a")) === null || wt === void 0 ? void 0 : wt[0]) === "a";
} catch {
  Rt = !1;
}
var vn = is ? (
  // Native
  function(t, n, r) {
    return t.startsWith(n, r);
  }
) : (
  // For IE11
  function(t, n, r) {
    return t.slice(r, r + n.length) === n;
  }
), Dt = as ? String.fromCodePoint : (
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
), bn = (
  // native
  os ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, r = 0, i = t; r < i.length; r++) {
        var a = i[r], o = a[0], l = a[1];
        n[o] = l;
      }
      return n;
    }
  )
), fr = ss ? (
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
), hs = ls ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(ns, "");
  }
), gs = us ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(rs, "");
  }
);
function hr(e, t) {
  return new RegExp(e, t);
}
var kt;
if (Rt) {
  var _n = hr("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  kt = function(t, n) {
    var r;
    _n.lastIndex = n;
    var i = _n.exec(t);
    return (r = i[1]) !== null && r !== void 0 ? r : "";
  };
} else
  kt = function(t, n) {
    for (var r = []; ; ) {
      var i = fr(t, n);
      if (i === void 0 || gr(i) || bs(i))
        break;
      r.push(i), n += i >= 65536 ? 2 : 1;
    }
    return Dt.apply(void 0, r);
  };
var ps = (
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
              type: X.pound,
              location: k(l, this.clonePosition())
            });
          } else if (a === 60 && !this.ignoreTag && this.peek() === 47) {
            if (r)
              break;
            return this.error(D.UNMATCHED_CLOSING_TAG, k(this.clonePosition(), this.clonePosition()));
          } else if (a === 60 && !this.ignoreTag && Mt(this.peek() || 0)) {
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
            type: X.literal,
            value: "<".concat(i, "/>"),
            location: k(r, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var a = this.parseMessage(t + 1, n, !0);
        if (a.err)
          return a;
        var o = a.val, l = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Mt(this.char()))
            return this.error(D.INVALID_TAG, k(l, this.clonePosition()));
          var u = this.clonePosition(), s = this.parseTagName();
          return i !== s ? this.error(D.UNMATCHED_CLOSING_TAG, k(u, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: X.tag,
              value: i,
              children: o,
              location: k(r, this.clonePosition())
            },
            err: null
          } : this.error(D.INVALID_TAG, k(l, this.clonePosition())));
        } else
          return this.error(D.UNCLOSED_TAG, k(r, this.clonePosition()));
      } else
        return this.error(D.INVALID_TAG, k(r, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && vs(this.char()); )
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
      var u = k(r, this.clonePosition());
      return {
        val: { type: X.literal, value: i, location: u },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !ms(this.peek() || 0)) ? (this.bump(), "<") : null;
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
      return Dt.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var r = this.char();
      return r === 60 || r === 123 || r === 35 && (n === "plural" || n === "selectordinal") || r === 125 && t > 0 ? null : (this.bump(), Dt(r));
    }, e.prototype.parseArgument = function(t, n) {
      var r = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(D.EXPECT_ARGUMENT_CLOSING_BRACE, k(r, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(D.EMPTY_ARGUMENT, k(r, this.clonePosition()));
      var i = this.parseIdentifierIfPossible().value;
      if (!i)
        return this.error(D.MALFORMED_ARGUMENT, k(r, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(D.EXPECT_ARGUMENT_CLOSING_BRACE, k(r, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: X.argument,
              // value does not include the opening and closing braces.
              value: i,
              location: k(r, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(D.EXPECT_ARGUMENT_CLOSING_BRACE, k(r, this.clonePosition())) : this.parseArgumentOptions(t, n, i, r);
        default:
          return this.error(D.MALFORMED_ARGUMENT, k(r, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), r = kt(this.message, n), i = n + r.length;
      this.bumpTo(i);
      var a = this.clonePosition(), o = k(t, a);
      return { value: r, location: o };
    }, e.prototype.parseArgumentOptions = function(t, n, r, i) {
      var a, o = this.clonePosition(), l = this.parseIdentifierIfPossible().value, u = this.clonePosition();
      switch (l) {
        case "":
          return this.error(D.EXPECT_ARGUMENT_TYPE, k(o, u));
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
            var f = gs(d.val);
            if (f.length === 0)
              return this.error(D.EXPECT_ARGUMENT_STYLE, k(this.clonePosition(), this.clonePosition()));
            var g = k(c, this.clonePosition());
            s = { style: f, styleLocation: g };
          }
          var y = this.tryParseArgumentClose(i);
          if (y.err)
            return y;
          var m = k(i, this.clonePosition());
          if (s && vn(s == null ? void 0 : s.style, "::", 0)) {
            var N = hs(s.style.slice(2));
            if (l === "number") {
              var d = this.parseNumberSkeletonFromString(N, s.styleLocation);
              return d.err ? d : {
                val: { type: X.number, value: r, location: m, style: d.val },
                err: null
              };
            } else {
              if (N.length === 0)
                return this.error(D.EXPECT_DATE_TIME_SKELETON, m);
              var p = N;
              this.locale && (p = es(N, this.locale));
              var f = {
                type: Re.dateTime,
                pattern: p,
                location: s.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Wo(p) : {}
              }, w = l === "date" ? X.date : X.time;
              return {
                val: { type: w, value: r, location: m, style: f },
                err: null
              };
            }
          }
          return {
            val: {
              type: l === "number" ? X.number : l === "date" ? X.date : X.time,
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
            return this.error(D.EXPECT_SELECT_ARGUMENT_OPTIONS, k(h, G({}, h)));
          this.bumpSpace();
          var E = this.parseIdentifierIfPossible(), x = 0;
          if (l !== "select" && E.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(D.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, k(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(D.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, D.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), E = this.parseIdentifierIfPossible(), x = d.val;
          }
          var _ = this.tryParsePluralOrSelectOptions(t, l, n, E);
          if (_.err)
            return _;
          var y = this.tryParseArgumentClose(i);
          if (y.err)
            return y;
          var A = k(i, this.clonePosition());
          return l === "select" ? {
            val: {
              type: X.select,
              value: r,
              options: bn(_.val),
              location: A
            },
            err: null
          } : {
            val: {
              type: X.plural,
              value: r,
              options: bn(_.val),
              offset: x,
              pluralType: l === "plural" ? "cardinal" : "ordinal",
              location: A
            },
            err: null
          };
        }
        default:
          return this.error(D.INVALID_ARGUMENT_TYPE, k(o, u));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(D.EXPECT_ARGUMENT_CLOSING_BRACE, k(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var r = this.char();
        switch (r) {
          case 39: {
            this.bump();
            var i = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(D.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, k(i, this.clonePosition()));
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
        r = Zo(t);
      } catch {
        return this.error(D.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: Re.number,
          tokens: r,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? Qo(r) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, r, i) {
      for (var a, o = !1, l = [], u = /* @__PURE__ */ new Set(), s = i.value, c = i.location; ; ) {
        if (s.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(D.EXPECT_PLURAL_ARGUMENT_SELECTOR, D.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = k(d, this.clonePosition()), s = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (u.has(s))
          return this.error(n === "select" ? D.DUPLICATE_SELECT_ARGUMENT_SELECTOR : D.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        s === "other" && (o = !0), this.bumpSpace();
        var g = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? D.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : D.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, k(this.clonePosition(), this.clonePosition()));
        var y = this.parseMessage(t + 1, n, r);
        if (y.err)
          return y;
        var m = this.tryParseArgumentClose(g);
        if (m.err)
          return m;
        l.push([
          s,
          {
            value: y.val,
            location: k(g, this.clonePosition())
          }
        ]), u.add(s), this.bumpSpace(), a = this.parseIdentifierIfPossible(), s = a.value, c = a.location;
      }
      return l.length === 0 ? this.error(n === "select" ? D.EXPECT_SELECT_ARGUMENT_SELECTOR : D.EXPECT_PLURAL_ARGUMENT_SELECTOR, k(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !o ? this.error(D.MISSING_OTHER_CLAUSE, k(this.clonePosition(), this.clonePosition())) : { val: l, err: null };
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
      var u = k(i, this.clonePosition());
      return a ? (o *= r, ds(o) ? { val: o, err: null } : this.error(n, u)) : this.error(t, u);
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
      var n = fr(this.message, t);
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
      if (vn(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && gr(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), r = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return r ?? null;
    }, e;
  }()
);
function Mt(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function ms(e) {
  return Mt(e) || e === 47;
}
function vs(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function gr(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function bs(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function Ut(e) {
  e.forEach(function(t) {
    if (delete t.location, ir(t) || ar(t))
      for (var n in t.options)
        delete t.options[n].location, Ut(t.options[n].value);
    else tr(t) && sr(t.style) || (nr(t) || rr(t)) && Ht(t.style) ? delete t.style.location : or(t) && Ut(t.children);
  });
}
function _s(e, t) {
  t === void 0 && (t = {}), t = G({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new ps(e, t).parse();
  if (n.err) {
    var r = SyntaxError(D[n.err.kind]);
    throw r.location = n.err.location, r.originalMessage = n.err.message, r;
  }
  return t != null && t.captureLocation || Ut(n.val), n.val;
}
var De;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(De || (De = {}));
var ct = (
  /** @class */
  function(e) {
    ut(t, e);
    function t(n, r, i) {
      var a = e.call(this, n) || this;
      return a.code = r, a.originalMessage = i, a;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), En = (
  /** @class */
  function(e) {
    ut(t, e);
    function t(n, r, i, a) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(r, '". Options are "').concat(Object.keys(i).join('", "'), '"'), De.INVALID_VALUE, a) || this;
    }
    return t;
  }(ct)
), Es = (
  /** @class */
  function(e) {
    ut(t, e);
    function t(n, r, i) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(r), De.INVALID_VALUE, i) || this;
    }
    return t;
  }(ct)
), ws = (
  /** @class */
  function(e) {
    ut(t, e);
    function t(n, r) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(r, '"'), De.MISSING_VALUE, r) || this;
    }
    return t;
  }(ct)
), ie;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(ie || (ie = {}));
function ys(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var r = t[t.length - 1];
    return !r || r.type !== ie.literal || n.type !== ie.literal ? t.push(n) : r.value += n.value, t;
  }, []);
}
function xs(e) {
  return typeof e == "function";
}
function Je(e, t, n, r, i, a, o) {
  if (e.length === 1 && hn(e[0]))
    return [
      {
        type: ie.literal,
        value: e[0].value
      }
    ];
  for (var l = [], u = 0, s = e; u < s.length; u++) {
    var c = s[u];
    if (hn(c)) {
      l.push({
        type: ie.literal,
        value: c.value
      });
      continue;
    }
    if (zo(c)) {
      typeof a == "number" && l.push({
        type: ie.literal,
        value: n.getNumberFormat(t).format(a)
      });
      continue;
    }
    var d = c.value;
    if (!(i && d in i))
      throw new ws(d, o);
    var f = i[d];
    if (jo(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), l.push({
        type: typeof f == "string" ? ie.literal : ie.object,
        value: f
      });
      continue;
    }
    if (nr(c)) {
      var g = typeof c.style == "string" ? r.date[c.style] : Ht(c.style) ? c.style.parsedOptions : void 0;
      l.push({
        type: ie.literal,
        value: n.getDateTimeFormat(t, g).format(f)
      });
      continue;
    }
    if (rr(c)) {
      var g = typeof c.style == "string" ? r.time[c.style] : Ht(c.style) ? c.style.parsedOptions : r.time.medium;
      l.push({
        type: ie.literal,
        value: n.getDateTimeFormat(t, g).format(f)
      });
      continue;
    }
    if (tr(c)) {
      var g = typeof c.style == "string" ? r.number[c.style] : sr(c.style) ? c.style.parsedOptions : void 0;
      g && g.scale && (f = f * (g.scale || 1)), l.push({
        type: ie.literal,
        value: n.getNumberFormat(t, g).format(f)
      });
      continue;
    }
    if (or(c)) {
      var y = c.children, m = c.value, N = i[m];
      if (!xs(N))
        throw new Es(m, "function", o);
      var p = Je(y, t, n, r, i, a), w = N(p.map(function(x) {
        return x.value;
      }));
      Array.isArray(w) || (w = [w]), l.push.apply(l, w.map(function(x) {
        return {
          type: typeof x == "string" ? ie.literal : ie.object,
          value: x
        };
      }));
    }
    if (ir(c)) {
      var h = c.options[f] || c.options.other;
      if (!h)
        throw new En(c.value, f, Object.keys(c.options), o);
      l.push.apply(l, Je(h.value, t, n, r, i));
      continue;
    }
    if (ar(c)) {
      var h = c.options["=".concat(f)];
      if (!h) {
        if (!Intl.PluralRules)
          throw new ct(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, De.MISSING_INTL_API, o);
        var E = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        h = c.options[E] || c.options.other;
      }
      if (!h)
        throw new En(c.value, f, Object.keys(c.options), o);
      l.push.apply(l, Je(h.value, t, n, r, i, f - (c.offset || 0)));
      continue;
    }
  }
  return ys(l);
}
function Ts(e, t) {
  return t ? G(G(G({}, e || {}), t || {}), Object.keys(e).reduce(function(n, r) {
    return n[r] = G(G({}, e[r]), t[r] || {}), n;
  }, {})) : e;
}
function Ns(e, t) {
  return t ? Object.keys(e).reduce(function(n, r) {
    return n[r] = Ts(e[r], t[r]), n;
  }, G({}, e)) : e;
}
function yt(e) {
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
function As(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: _t(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.NumberFormat).bind.apply(t, bt([void 0], n, !1)))();
    }, {
      cache: yt(e.number),
      strategy: Et.variadic
    }),
    getDateTimeFormat: _t(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, bt([void 0], n, !1)))();
    }, {
      cache: yt(e.dateTime),
      strategy: Et.variadic
    }),
    getPluralRules: _t(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.PluralRules).bind.apply(t, bt([void 0], n, !1)))();
    }, {
      cache: yt(e.pluralRules),
      strategy: Et.variadic
    })
  };
}
var Ls = (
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
          return !d.length || f.type !== ie.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
        }, []);
        return c.length <= 1 ? c[0] || "" : c;
      }, this.formatToParts = function(u) {
        return Je(a.ast, a.locales, a.formatters, a.formats, u, void 0, a.message);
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
        var l = ko(o, ["formatters"]);
        this.ast = e.__parse(t, G(G({}, l), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = Ns(e.formats, r), this.formatters = i && i.formatters || As(this.formatterCache);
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
    }, e.__parse = _s, e.formats = {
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
), Cs = Ls;
const Ss = () => {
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
    return new Cs(i, u, void 0, {
      ignoreTag: l
    }).format(o);
  } });
}, Bs = () => (e, t) => (t.setFinalFormatter(Ss()), e), Ps = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, Os = "Set your own", Is = "Copy", Hs = "Copied", Rs = "Copy failed", Ds = "Select a color", ks = "Color picker", Ms = "Color picker for {label}", Us = "Open color picker. Current color: {color}", Fs = "Open color picker. No color selected", Gs = "Clear color selection", $s = {
  rules: Ps,
  set_your_own: Os,
  copy: Is,
  copied: Hs,
  copy_failed: Rs,
  select_a_color: Ds,
  color_picker: ks,
  color_picker_for: Ms,
  color_picker_open: Us,
  color_picker_open_empty: Fs,
  clear_color: Gs
}, Vs = ["en"], js = [...Vs, "en-US"], zs = {
  en: $s
}, pr = ra().use(ia()).use(Mi()).use(Bs()), qs = window.location.hostname.startsWith("deploy-preview");
qs && pr.use(na({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const ce = pr.init({
  availableLanguages: [...js],
  language: "en",
  staticData: zs
}), Ws = (e) => e == null ? !0 : Number(e) >= 0 && new Ve(Number(e)).modulo(0.01).toNumber() === 0, Xs = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : ce.t("rules.positive_integer"), Zs = (e = 240) => (t) => (t || "").length <= e || ce.t("rules.max_length", { limit: e }), Ys = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || ce.t("rules.min_length", { limit: e }), Js = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || ce.t("rules.max_value", { limit: e }), Ks = (e = 0, t) => (n) => Number(n) >= e || t || ce.t("rules.min_value", { limit: e }), Qs = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || ce.t("rules.url");
  }
  return !e || ce.t("rules.required");
}, el = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, tl = (e) => !!e || ce.t("rules.required"), nl = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || ce.t("rules.email"), rl = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, il = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || ce.t("form_hint_password_complexity"), al = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((r, i) => r === t && i !== n);
}, ol = (e) => (t) => (t == null ? void 0 : t.length) >= e || ce.t("rules.array_min_length", { limit: e }), mr = Z({
  data() {
    return {
      rules: {
        arrayMinLength: ol,
        domain: el,
        email: nl,
        emailName: rl,
        maxlength: Zs,
        maxTwoDecimal: Ws,
        maxValue: Js,
        minlength: Ys,
        minValue: Ks,
        password: il,
        positiveInteger: Xs,
        required: tl,
        unique: al,
        url: Qs
      }
    };
  }
}), sl = Z({
  name: "GsInput",
  mixins: [mr],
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
function ll(e, t, n, r, i, a) {
  return C(), J(An, Le({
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
  }), rt({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: M(() => [
        le(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const vr = /* @__PURE__ */ ne(sl, [["render", ll], ["__scopeId", "data-v-7750213e"]]), ul = /* @__PURE__ */ Z({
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
    const n = e, r = t, i = ee(!1), a = ee(null), o = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), l = H(() => {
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
    return (c, d) => (C(), J(Nn, {
      "model-value": i.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": u
    }, {
      activator: M(({ props: f }) => [
        W(An, Le({ ...c.$attrs, ...f }, {
          "model-value": l.value,
          "hide-details": e.hideDetails,
          class: "gs-date-input",
          color: "green",
          "prepend-inner-icon": e.range ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
          variant: "outlined",
          readonly: "",
          "onUpdate:modelValue": d[0] || (d[0] = (g) => g || r("update:modelValue", e.range ? [] : null))
        }), null, 16, ["model-value", "hide-details", "prepend-inner-icon"])
      ]),
      default: M(() => [
        W(Gn, {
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
}), cl = { class: "gs-action-button__label" }, dl = { class: "gs-action-button__item-content" }, fl = { class: "gs-action-button__item-text" }, hl = { class: "gs-action-button__item-title" }, gl = { class: "gs-action-button__item-description" }, pl = /* @__PURE__ */ Z({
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
    const n = e, r = t, i = (o = Ar()) == null ? void 0 : o.appContext.config.globalProperties.$router;
    function a(l, u) {
      l.to && i && i.push(l.to), r("select", l, u);
    }
    return (l, u) => (C(), J(Y(Tn), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: M(({ props: s }) => [
        W(Y(Dr), Le(s, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: M(() => [
            W(Y(Be), { size: "20" }, {
              default: M(() => [...u[0] || (u[0] = [
                we("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: M(() => [
            W(Y(Be), { size: "20" }, {
              default: M(() => [...u[1] || (u[1] = [
                we("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: M(() => [
            $("span", cl, j(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: M(() => [
        W(Y(Hr), {
          class: "gs-action-button__menu",
          style: pe(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: M(() => [
            (C(!0), I(he, null, me(n.items, (s, c) => (C(), J(Y(Rr), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => a(s, c)
            }, {
              default: M(() => [
                $("div", dl, [
                  W(Y(Be), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: M(() => [
                      we(j(s.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  $("div", fl, [
                    $("span", hl, j(s.title), 1),
                    $("span", gl, j(s.text), 1)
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
}), ml = /* @__PURE__ */ ne(pl, [["__scopeId", "data-v-b5e0b226"]]), vl = ["aria-disabled", "aria-label"], bl = /* @__PURE__ */ Z({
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
    const n = e, r = t, i = H(() => [
      "gs-action-card",
      {
        "gs-action-card--disabled": n.disabled,
        "gs-action-card--full-width": n.fullWidth,
        "gs-action-card--selected": n.selected
      }
    ]), a = (o) => {
      n.disabled || r("click", o);
    };
    return (o, l) => (C(), I("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: ae(i.value),
      style: pe({
        padding: e.padding,
        width: e.width,
        height: e.height
      }),
      role: "button",
      onClick: a
    }, [
      le(o.$slots, "default", {}, void 0, !0)
    ], 14, vl));
  }
}), Ft = /* @__PURE__ */ ne(bl, [["__scopeId", "data-v-cc98c1b9"]]), _l = { class: "gs-tooltip" }, El = { class: "gs-tooltip__popup" }, wl = /* @__PURE__ */ Z({
  __name: "GsTooltip",
  props: {
    text: {},
    variant: {},
    placement: {},
    iconSize: {}
  },
  setup(e) {
    const t = e, n = H(
      () => t.variant === "light" ? "gs-tooltip--light" : "gs-tooltip--dark"
    ), r = H(() => t.placement || "top");
    return (i, a) => (C(), I("div", _l, [
      W(jr, {
        class: ae([n.value]),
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
        activator: M(({ props: o }) => [
          i.$slots.activator ? le(i.$slots, "activator", { props: o }, void 0, !0, 0) : (C(), I("div", Le({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, o), [
            W(Vt, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: M(() => [
          $("div", El, j(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), br = /* @__PURE__ */ ne(wl, [["__scopeId", "data-v-f2322950"]]), yl = { class: "gs-preset-input" }, xl = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, Tl = { class: "gs-preset-input__card-content" }, Nl = { class: "gs-preset-input__card-label" }, Al = { class: "gs-preset-input__card-value" }, Ll = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, Cl = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, Sl = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, Bl = /* @__PURE__ */ Z({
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
    const { t: n } = at(), r = e, i = H(() => r.presets.findIndex((c) => c.value === r.modelValue)), a = ee(!1);
    $t(() => {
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
    return (c, d) => (C(), I("div", yl, [
      $("div", xl, [
        (C(!0), I(he, null, me(r.presets, (f, g) => (C(), J(Ft, {
          key: f.value,
          "aria-label": f.label,
          selected: i.value === g && !a.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (y) => u(g)
        }, {
          default: M(() => [
            $("div", Tl, [
              $("div", Nl, [
                we(j(f.label) + " ", 1),
                f.info ? (C(), J(br, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : Q("", !0)
              ]),
              $("div", Al, j(r.prefix || "") + j(f.value) + j(r.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        W(Ft, {
          "aria-label": c.$t("set_your_own"),
          selected: a.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: s
        }, {
          default: M(() => [
            $("div", Ll, [
              $("div", Cl, j(Y(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      a.value ? (C(), I("div", Sl, [
        W(vr, {
          "hide-details": r.inputHideDetails ?? !1,
          label: r.inputLabel || "",
          "model-value": r.modelValue,
          placeholder: r.inputPlaceholder,
          rules: r.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": l
        }, rt({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: M(() => [
              $("strong", null, j(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : Q("", !0)
    ]));
  }
}), Pl = /* @__PURE__ */ ne(Bl, [["__scopeId", "data-v-4fa71879"]]), Ol = {
  key: 0,
  class: "simple-table__loading"
}, Il = { class: "simple-table__header" }, Hl = ["aria-hidden"], Rl = {
  key: 2,
  class: "simple-table__empty"
}, Dl = /* @__PURE__ */ Z({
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
    const n = e, r = t, i = H(() => ({
      "--simple-table-min-height": n.minHeight
    })), a = (o) => {
      n.rowsClickable && r("row-click", o);
    };
    return (o, l) => (C(), I("div", {
      class: ae(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: pe(i.value)
    }, [
      e.loading ? (C(), I("div", Ol, [
        (C(!0), I(he, null, me(e.skeletonRowCount, (u) => (C(), J(zr, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (C(), I(he, { key: 1 }, [
        $("div", Il, [
          (C(!0), I(he, null, me(e.columns, (u) => (C(), I("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, j(u.label), 9, Hl))), 128))
        ]),
        (C(!0), I(he, null, me(e.items, (u) => (C(), J(Gt(e.rowsClickable ? "button" : "div"), Le({
          key: u.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (s) => a(u)
        }), {
          default: M(() => [
            le(o.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (C(), I("div", Rl, [
        le(o.$slots, "empty")
      ]))
    ], 6));
  }
}), kl = {
  key: 1,
  class: "gs-layout-card__description"
}, Ml = {
  key: 0,
  class: "gs-layout-card__actions"
}, Ul = {
  key: 1,
  class: "gs-layout-card__body"
}, Fl = {
  key: 2,
  class: "gs-layout-card__footer"
}, Gl = /* @__PURE__ */ Z({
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
    const t = e, n = Lr(), r = Cr(), i = H(() => [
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
    ]), a = H(() => {
      const o = { ...n };
      return delete o.class, o;
    });
    return (o, l) => (C(), I("section", Le({ class: i.value }, a.value), [
      e.title || e.description || o.$slots.header || o.$slots.actions ? (C(), I("header", {
        key: 0,
        class: ae([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": o.$slots.actions }
        ])
      }, [
        le(o.$slots, "header", {}, () => [
          $("div", {
            class: ae([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (C(), J(Gt(e.titleTag), {
              key: 0,
              class: ae(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: M(() => [
                we(j(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : Q("", !0),
            e.description ? (C(), I("p", kl, j(e.description), 1)) : Q("", !0)
          ], 2)
        ], !0),
        o.$slots.actions ? (C(), I("div", Ml, [
          le(o.$slots, "actions", {}, void 0, !0)
        ])) : Q("", !0)
      ], 2)) : Q("", !0),
      o.$slots.default ? (C(), I("div", Ul, [
        le(o.$slots, "default", {}, void 0, !0)
      ])) : Q("", !0),
      o.$slots.footer ? (C(), I("div", Fl, [
        le(o.$slots, "footer", {}, void 0, !0)
      ])) : Q("", !0)
    ], 16));
  }
}), $l = /* @__PURE__ */ ne(Gl, [["__scopeId", "data-v-184a34e0"]]), Vl = {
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
}, jl = qr({
  icons: {
    defaultSet: "mdi",
    aliases: Xr,
    sets: {
      mdi: Wr
    }
  },
  theme: {
    defaultTheme: "greenspark",
    themes: {
      greenspark: Vl
    }
  }
});
function zl(e) {
  e.use(aa, { tolgee: ce }).use(jl);
}
const ql = {
  GsButton: ai,
  GsAlertBar: ni,
  GsFilter: Ba,
  GsCopyButton: Fn,
  GsCodeBlock: pa,
  GsColorPicker: _a,
  GsTabs: Ra,
  GsTag: Ma,
  GsSelect: Fa,
  GsDivider: $a,
  GsInput: vr,
  GsDateInput: ul,
  RulesMixin: mr,
  GsActionButton: ml,
  GsActionCard: Ft,
  GsTooltip: br,
  GsPresetInput: Pl,
  GsSimpleTable: Dl,
  GsLayoutCard: $l
}, uu = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    zl(e);
    for (const [t, n] of Object.entries(ql))
      e.component(t, n);
  }
};
export {
  ml as GsActionButton,
  Ft as GsActionCard,
  ni as GsAlertBar,
  ai as GsButton,
  pa as GsCodeBlock,
  _a as GsColorPicker,
  Fn as GsCopyButton,
  ul as GsDateInput,
  $a as GsDivider,
  Ba as GsFilter,
  vr as GsInput,
  $l as GsLayoutCard,
  Pl as GsPresetInput,
  Fa as GsSelect,
  Dl as GsSimpleTable,
  Ra as GsTabs,
  Ma as GsTag,
  br as GsTooltip,
  mr as RulesMixin,
  uu as default
};
