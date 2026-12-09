import { defineComponent as Z, computed as I, openBlock as L, createElementBlock as H, normalizeClass as re, createElementVNode as D, createVNode as j, unref as Y, createCommentVNode as Q, withDirectives as Pr, createBlock as K, resolveDynamicComponent as zt, normalizeStyle as pe, withCtx as F, createTextVNode as Ee, toDisplayString as z, renderSlot as le, inject as qt, onMounted as Wt, ref as ee, onBeforeMount as Ir, onUnmounted as Cn, watch as Fe, onBeforeUnmount as Ln, Fragment as he, renderList as me, mergeProps as we, withKeys as Ue, withModifiers as Be, createSlots as it, normalizeProps as Hr, guardReactiveProps as Rr, getCurrentInstance as Sn, useAttrs as Dr, useSlots as kr, warn as Mr, shallowRef as Fr, watchEffect as Ur, provide as Gr, h as $r } from "vue";
import { VIcon as Oe, VProgressCircular as Vr, VMenu as On, VCard as jr, VCardText as zr, VColorPicker as qr, VTextField as Wr, VList as Xr, VListItem as Zr, VBtn as Yr } from "vuetify/components";
import { Ripple as Kr } from "vuetify/directives";
import { VBtn as qe } from "vuetify/components/VBtn";
import { VDatePickerMonths as Jr, VDatePickerYears as Qr, VDatePickerMonth as ei } from "vuetify/components/VDatePicker";
import { VSpacer as ti } from "vuetify/components/VGrid";
import { VSheet as ni } from "vuetify/components/VSheet";
import { VIcon as Xt } from "vuetify/components/VIcon";
import { VMenu as Bn } from "vuetify/components/VMenu";
import { VSelect as ri } from "vuetify/components/VSelect";
import { VTextField as Pn } from "vuetify/components/VTextField";
import { VTooltip as ii } from "vuetify/components/VTooltip";
import { VSkeletonLoader as ai } from "vuetify/components/VSkeletonLoader";
import { createVuetify as oi } from "vuetify";
const si = { class: "d-flex" }, li = { class: "gs-alert-bar__content" }, ui = { class: "gs-alert-bar__icon" }, ci = { class: "d-flex flex-column" }, di = ["innerHTML"], fi = ["innerHTML"], hi = /* @__PURE__ */ Z({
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
    return (r, i) => (L(), H("div", {
      class: re(n.value),
      role: "alert"
    }, [
      D("div", si, [
        D("div", li, [
          D("div", ui, [
            j(Y(Oe), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          D("div", ci, [
            e.title ? (L(), H("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, di)) : Q("", !0),
            D("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, fi)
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
}, gi = /* @__PURE__ */ ne(hi, [["__scopeId", "data-v-5fb92636"]]), pi = {
  key: 1,
  class: "text"
}, mi = /* @__PURE__ */ Z({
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
    return (o, l) => Pr((L(), K(zt(n.value), {
      class: re(i.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: pe({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: F(() => [
        t.icon && !t.loading ? (L(), K(Y(Oe), {
          key: 0,
          class: "icon"
        }, {
          default: F(() => [
            Ee(z(t.icon), 1)
          ]),
          _: 1
        })) : Q("", !0),
        o.$slots.default ? (L(), H("span", pi, [
          le(o.$slots, "default", {}, void 0, !0)
        ])) : Q("", !0),
        t.loading ? (L(), K(Y(Vr), {
          key: 2,
          size: a.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : Q("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [Kr, r.value]
    ]);
  }
}), vi = /* @__PURE__ */ ne(mi, [["__scopeId", "data-v-c9c252f8"]]);
var bi = Object.defineProperty, _i = Object.defineProperties, yi = Object.getOwnPropertyDescriptors, Qe = Object.getOwnPropertySymbols, In = Object.prototype.hasOwnProperty, Hn = Object.prototype.propertyIsEnumerable, tn = (e, t, n) => t in e ? bi(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Pe = (e, t) => {
  for (var n in t || (t = {}))
    In.call(t, n) && tn(e, n, t[n]);
  if (Qe)
    for (var n of Qe(t))
      Hn.call(t, n) && tn(e, n, t[n]);
  return e;
}, Ei = (e, t) => _i(e, yi(t)), Rn = (e, t) => {
  var n = {};
  for (var r in e)
    In.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Qe)
    for (var r of Qe(e))
      t.indexOf(r) < 0 && Hn.call(e, r) && (n[r] = e[r]);
  return n;
}, nn;
function wi(e, t) {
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
function at(e) {
  return !!(e && typeof e.then == "function");
}
function Xe(e, t) {
  return at(e) ? Promise.resolve(e).then(t) : t(e);
}
function mt(e, t, n) {
  function r(i) {
    const a = t(i);
    throw e.emit(a), console.error(a), a;
  }
  try {
    const i = n();
    return at(i) ? i.catch(r) : i;
  } catch (i) {
    r(i);
  }
}
function rn(e) {
  const t = (Array.isArray(e) ? e : [e]).map((a) => `'${a}'`), n = t.slice(-2).join(" or ");
  return `Tolgee: You need to specify ${[...t.slice(0, -2), n].join(", ")} option`;
}
function xi(e) {
  return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function Dn(e) {
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e;
}
function de(e) {
  return Dn(e) || [];
}
function Ti(e, t) {
  return xi(t) ? de(t == null ? void 0 : t[e]) : de(t);
}
function At(e) {
  return Array.from(new Set(e));
}
function kn(e) {
  return e && e.replace(/\/+$/, "");
}
function Ni(e) {
  if (typeof e == "string")
    return e;
  if (typeof (e == null ? void 0 : e.message) == "string")
    return e.message;
}
const Ai = (e, t) => fetch(e, t);
function Ci(e) {
  return Object.fromEntries(new Headers(e).entries());
}
const Mn = (e = Ai) => (t, n) => {
  let r = Ci(n == null ? void 0 : n.headers);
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
function Li(e, t, n) {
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
function Si(e, t) {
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
    onUpdate: Li(r, e, t),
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
class an extends Error {
  constructor(t, n, r = !1) {
    const { language: i, namespace: a } = t;
    super(`Tolgee: Failed to fetch record for "${i}"${a && ` and "${a}"`}`), this.cause = n, this.isDev = r, this.name = "RecordFetchError", this.language = i, this.namespace = a;
  }
}
class Oi extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageDetectorError";
  }
}
class on extends Error {
  constructor(t, n) {
    super(t), this.cause = n, this.name = "LanguageStorageError";
  }
}
const Fn = (e) => {
  const t = /* @__PURE__ */ new Map();
  return Object.entries(e).forEach(([n, r]) => {
    if (r != null) {
      if (typeof r == "object") {
        Fn(r).forEach((i, a) => {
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
function Bi(e, t, n, r, i, a, o) {
  const l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let s = {}, c = 0;
  function d(m, x, p) {
    const E = _e(m);
    u.set(E, {
      data: Fn(x),
      version: p
    }), e.onCacheChange.emit(m);
  }
  async function f(m) {
    function x(h) {
      const y = new an(m, h);
      throw e.onError.emit(y), console.error(y), y;
    }
    const p = t(m);
    if (at(p)) {
      const h = await p.catch(x);
      if (h !== void 0)
        return h;
    }
    const E = s[_e(m)];
    if (typeof E == "function")
      try {
        return await E();
      } catch (h) {
        x(h);
      }
    else
      return E;
  }
  async function g(m, x) {
    let p;
    if (x)
      try {
        p = await n(m);
      } catch (E) {
        const h = new an(m, E, !0);
        e.onError.emit(h), console.warn(h);
      }
    return p || (p = await f(m)), p;
  }
  const w = Object.freeze({
    addStaticData(m) {
      m && (s = Object.assign(Object.assign({}, s), m), Object.entries(m).forEach(([x, p]) => {
        if (typeof p != "function") {
          const E = Ge(x), h = u.get(x);
          (!h || h.version === 0) && d(E, p, 0);
        }
      }));
    },
    invalidate() {
      l.clear(), c += 1;
    },
    addRecord(m, x) {
      d(m, x, c);
    },
    exists(m, x = !1) {
      const p = u.get(_e(m));
      return p && x ? p.version === c : !!p;
    },
    getRecord(m) {
      var x;
      return (x = u.get(_e(r(m)))) === null || x === void 0 ? void 0 : x.data;
    },
    getTranslation(m, x) {
      var p;
      return (p = u.get(_e(m))) === null || p === void 0 ? void 0 : p.data.get(x);
    },
    getTranslationNs(m, x, p) {
      var E;
      for (const h of m)
        for (const y of x) {
          const T = (E = u.get(_e({ language: y, namespace: h }))) === null || E === void 0 ? void 0 : E.data.get(p);
          if (T != null)
            return [h];
        }
      return At(m);
    },
    getTranslationFallback(m, x, p) {
      var E;
      for (const h of m)
        for (const y of x) {
          const T = (E = u.get(_e({ language: y, namespace: h }))) === null || E === void 0 ? void 0 : E.data.get(p);
          if (T != null)
            return T;
        }
    },
    changeTranslation(m, x, p) {
      var E;
      const h = (E = u.get(_e(m))) === null || E === void 0 ? void 0 : E.data;
      h == null || h.set(x, p), e.onCacheChange.emit(Object.assign(Object.assign({}, m), { key: x }));
    },
    isFetching(m) {
      if (i())
        return !0;
      if (m === void 0)
        return l.size > 0;
      const x = de(m);
      return !!Array.from(l.keys()).find((p) => x.includes(Ge(p).namespace));
    },
    isLoading(m, x) {
      const p = de(x);
      return !!(i() || Array.from(l.keys()).find((E) => {
        const h = Ge(E);
        return (!p.length || p.includes(h.namespace)) && !w.exists({
          namespace: h.namespace,
          language: m
        });
      }));
    },
    async loadRecords(m, x) {
      const p = m.map((h) => {
        const y = r(h), T = _e(y), _ = l.get(T);
        if (_)
          return {
            new: !1,
            promise: _,
            keyObject: y,
            cacheKey: T
          };
        const A = g(y, x) || Promise.resolve(void 0);
        return l.set(T, A), {
          new: !0,
          promise: A,
          keyObject: y,
          cacheKey: T
        };
      });
      a.notify(), o.notify();
      const E = await Promise.all(p.map((h) => h.promise));
      return p.forEach((h, y) => {
        const T = l.get(h.cacheKey) !== h.promise;
        if (h.new && !T) {
          l.delete(h.cacheKey);
          const _ = E[y];
          _ ? w.addRecord(h.keyObject, _) : w.getRecord(h.keyObject) || w.addRecord(h.keyObject, {});
        }
      }), a.notify(), o.notify(), p.map((h) => w.getRecord(h.keyObject));
    },
    getAllRecords() {
      return Array.from(u.entries()).map(([x, p]) => Object.assign(Object.assign({}, Ge(x)), { data: p.data }));
    }
  });
  return w;
}
function Un(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
  return n;
}
const Pi = {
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
}, Ct = "invalid", Ii = "https://app.tolgee.io", Hi = ({ key: e }) => e, Ri = {
  defaultNs: "",
  observerOptions: Pi,
  observerType: "invisible",
  onFormatError: Ct,
  apiUrl: Ii,
  fetch: Mn(),
  onTranslationMissing: Hi
}, Lt = (...e) => {
  let t = {};
  return e.forEach((n) => {
    t = Object.assign(Object.assign(Object.assign({}, t), n), { observerOptions: Object.assign(Object.assign({}, t.observerOptions), n == null ? void 0 : n.observerOptions) });
  }), t;
};
function sn(e, t) {
  const n = Lt(Ri, t == null ? void 0 : t.initialOptions, e);
  return n.apiUrl = kn(n.apiUrl), e != null && e.fetch && (n.fetch = Mn(e.fetch)), {
    initialOptions: n,
    activeNamespaces: (t == null ? void 0 : t.activeNamespaces) || /* @__PURE__ */ new Map(),
    language: t == null ? void 0 : t.language,
    pendingLanguage: t == null ? void 0 : t.language,
    isInitialLoading: !1,
    isRunning: !1
  };
}
function Di(e, t, n, r, i, a, o, l) {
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
  }, c = async ({ keysAndDefaults: v, target: N }) => {
    var C;
    const O = v.map(({ key: R, ns: se, defaultValue: xe }) => ({
      key: R,
      defaultValue: xe,
      fallbackNamespaces: r(se),
      namespace: i({ key: R, ns: se })[0],
      translation: a({
        key: R,
        ns: se
      })
    }));
    (C = s.ui) === null || C === void 0 || C.handleElementClick(O, N);
  }, d = (v, N) => {
    var C;
    return ((C = s.observer) === null || C === void 0 ? void 0 : C.findPositions(v, N)) || [];
  };
  function f(v) {
    const N = a({
      key: v.key,
      ns: v.ns
    });
    return V.formatTranslation(Object.assign(Object.assign({}, v), { translation: N, formatEnabled: !0 }));
  }
  function g() {
    return { fetch: t().fetch };
  }
  function w(v) {
    s.observer = v == null ? void 0 : v();
  }
  function m() {
    return !!s.observer;
  }
  function x(v) {
    v && s.formatters.push(v);
  }
  function p(v) {
    s.finalFormatter = v;
  }
  function E(v) {
    u.ui = v;
  }
  function h() {
    return !!u.ui;
  }
  function y(v) {
    s.languageStorage = v;
  }
  function T(v) {
    s.languageDetector = v;
  }
  function _() {
    return mt(l.onError, (v) => new on("Tolgee: Failed to load language", v), () => {
      var v;
      return (v = s.languageStorage) === null || v === void 0 ? void 0 : v.getLanguage(g());
    });
  }
  function A() {
    if (!s.languageDetector)
      return;
    const v = n();
    return mt(l.onError, (N) => new Oi("Tolgee: Failed to detect language", N), () => {
      var N;
      return (N = s.languageDetector) === null || N === void 0 ? void 0 : N.getLanguage(Object.assign({ availableLanguages: v }, g()));
    });
  }
  function U(v) {
    v && s.backends.push(v);
  }
  function G(v) {
    s.devBackend = v;
  }
  function W(v, N) {
    const C = Object.freeze({
      setFinalFormatter: p,
      addFormatter: x,
      setObserver: w,
      hasObserver: m,
      setUi: E,
      hasUi: h,
      setDevBackend: G,
      addBackend: U,
      setLanguageDetector: T,
      setLanguageStorage: y
    });
    N(v, C);
  }
  const V = Object.freeze({
    addPlugin: W,
    findPositions: d,
    run() {
      var v, N;
      const { apiKey: C, apiUrl: O, projectId: R, observerOptions: se, tagNewKeys: xe, filterTag: gt } = t();
      s.ui = (v = u.ui) === null || v === void 0 ? void 0 : v.call(u, {
        apiKey: C,
        apiUrl: O,
        projectId: R,
        highlight: V.highlight,
        changeTranslation: o,
        findPositions: d,
        onPermanentChange: (ke) => l.onPermanentChange.emit(ke),
        tagNewKeys: xe,
        filterTag: gt
      }), (N = s.observer) === null || N === void 0 || N.run({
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
      const v = n(), N = _();
      return Xe(N, (C) => (!v || v.includes(C)) && C ? C : A());
    },
    setStoredLanguage(v) {
      return mt(l.onError, (N) => new on("Tolgee: Failed to store language", N), () => {
        var N;
        return (N = s.languageStorage) === null || N === void 0 ? void 0 : N.setLanguage(v, g());
      });
    },
    getDevBackend() {
      return s.devBackend;
    },
    getBackendRecord: async ({ language: v, namespace: N }) => {
      for (const C of s.backends) {
        const O = await C.getRecord(Object.assign({
          language: v,
          namespace: N
        }, g()));
        if (O !== void 0)
          return O;
      }
    },
    getBackendDevRecord: async ({ language: v, namespace: N }) => {
      var C;
      const { apiKey: O, apiUrl: R, projectId: se, filterTag: xe } = t();
      return (C = s.devBackend) === null || C === void 0 ? void 0 : C.getRecord(Object.assign({
        apiKey: O,
        apiUrl: R,
        projectId: se,
        language: v,
        namespace: N,
        filterTag: xe
      }, g()));
    },
    getLanguageDetector() {
      return s.languageDetector;
    },
    retranslate() {
      var v;
      (v = s.observer) === null || v === void 0 || v.retranslate();
    },
    highlight: (v, N) => {
      var C, O;
      return ((O = (C = s.observer) === null || C === void 0 ? void 0 : C.highlight) === null || O === void 0 ? void 0 : O.call(C, v, N)) || { unhighlight() {
      } };
    },
    unwrap(v) {
      var N;
      return s.observer ? (N = s.observer) === null || N === void 0 ? void 0 : N.unwrap(v) : { text: v, keys: [] };
    },
    wrap(v) {
      var N;
      return s.observer ? (N = s.observer) === null || N === void 0 ? void 0 : N.wrap(v) : v.translation;
    },
    hasDevBackend() {
      return !!V.getDevBackend();
    },
    formatTranslation(v) {
      var N, { formatEnabled: C } = v, O = Un(v, ["formatEnabled"]);
      const { key: R, translation: se, defaultValue: xe, noWrap: gt, params: ke, ns: Sr, orEmpty: Or } = O, Me = se ?? xe;
      let Kt = "";
      se == null && (Kt = t().onTranslationMissing(O));
      let ue = Me ?? (Or ? "" : Kt);
      const ze = e(), Jt = C || !(!((N = s.observer) === null || N === void 0) && N.outputNotFormattable), Qt = (Se) => s.observer && !gt ? s.observer.wrap({
        key: R,
        translation: Se,
        defaultValue: xe,
        params: ke,
        ns: Sr
      }) : Se;
      ue = Qt(ue);
      try {
        if (Me && ze && Jt)
          for (const Se of s.formatters)
            ue = Se.format({
              translation: ue,
              language: ze,
              params: ke
            });
        s.finalFormatter && Me && ze && Jt && (ue = s.finalFormatter.format({
          translation: ue,
          language: ze,
          params: ke
        }));
      } catch (Se) {
        console.error(Se);
        const Br = Ni(Se) || Ct, pt = t().onFormatError, en = typeof pt;
        en === "string" ? ue = pt : en === "function" ? ue = pt(Br, O) : ue = Ct, ue = Qt(ue);
      }
      return ue;
    }
  });
  return V;
}
const ln = (e, t, n) => {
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
function ki(e, t, n) {
  let r = sn(), i;
  const a = Object.freeze({
    init(o) {
      r = sn(o, r);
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
      return At([
        ...r.initialOptions.ns || [r.initialOptions.defaultNs],
        ...de(r.initialOptions.fallbackNs),
        ...r.activeNamespaces.keys()
      ]);
    },
    getFallbackLangs(o) {
      const l = o || a.getLanguage();
      return l ? At([
        l,
        ...Ti(l, r.initialOptions.fallbackLanguage)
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
      o ? i = Object.assign(Object.assign({}, o), { apiUrl: kn(o.apiUrl) }) : i = void 0;
    }
  });
  return a;
}
function Mi(e) {
  var { ns: t, noWrap: n, orEmpty: r, params: i, language: a } = e, o = Un(e, ["ns", "noWrap", "orEmpty", "params", "language"]);
  return Object.assign(Object.assign({}, {
    ns: t,
    noWrap: n,
    orEmpty: r,
    language: a
  }), { params: Object.assign({}, o) });
}
const et = (e, ...t) => {
  let n = {}, r;
  return typeof e == "object" ? n = e : (n.key = e, typeof t[0] == "string" ? (n.defaultValue = t[0], r = t[1]) : typeof t[0] == "object" && (r = t[0])), r && (n = Object.assign(Object.assign({}, Mi(r)), n)), n;
};
function Fi({ options: e }) {
  const t = Si(u, s), n = ln(!1, () => o.isFetching(), t.onFetchingChange.emit), r = ln(!1, () => T.isLoading(), t.onLoadingChange.emit), i = ki(t.onLanguageChange, t.onPendingLanguageChange, t.onRunningChange), a = Di(i.getLanguage, i.getInitialOptions, i.getAvailableLanguages, c, x, p, f, t), o = Bi(t, a.getBackendRecord, a.getBackendDevRecord, i.withDefaultNs, i.isInitialLoading, n, r);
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
    const G = i.withDefaultNs(_), W = o.getTranslation(G, A);
    return o.changeTranslation(G, A, U), {
      revert() {
        o.changeTranslation(G, A, W);
      }
    };
  }
  function g(_) {
    i.init(_), o.addStaticData(i.getInitialOptions().staticData);
  }
  function w(_, A) {
    const U = i.getFallbackLangs(_), G = d(A), W = [];
    return U.forEach((V) => {
      G.forEach((v) => {
        o.exists({ language: V, namespace: v }, !0) || W.push({ language: V, namespace: v });
      });
    }), W;
  }
  function m(_, A) {
    const U = w(_, A);
    if (U.length)
      return Xe(T.loadRecords(U), () => {
      });
  }
  function x({ key: _, ns: A }) {
    const U = i.getFallbackLangs(), G = c(A ?? void 0);
    return o.getTranslationNs(G, U, _);
  }
  function p({ key: _, ns: A, language: U }) {
    const G = c(A ?? void 0), W = i.getFallbackLangs(U);
    return o.getTranslationFallback(G, W, _);
  }
  function E() {
    const _ = Xe(h(), () => m());
    if (at(_))
      return i.setInitialLoading(!0), n.notify(), r.notify(), Promise.resolve(_).then(() => {
        i.setInitialLoading(!1), n.notify(), r.notify(), t.onInitialLoaded.emit();
      });
    t.onInitialLoaded.emit();
  }
  function h() {
    if (i.getLanguage())
      return;
    const A = a.getInitialLanguage();
    return Xe(A, (U) => {
      const G = U || i.getInitialOptions().defaultLanguage;
      G && i.setLanguage(G);
    });
  }
  function y() {
    if ((a.getLanguageDetector() || a.getLanguageStorage()) && !i.getAvailableLanguages())
      throw new Error(rn("availableLanguages"));
    if (!i.getLanguage() && !i.getInitialOptions().defaultLanguage)
      throw new Error(rn(["defaultLanguage", "language"]));
  }
  const T = Object.freeze(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, t), i), a), o), {
    init: g,
    getTranslation: p,
    changeTranslation: f,
    getTranslationNs: x,
    getDefaultAndFallbackNs: c,
    findPositions: a.findPositions,
    getRequiredRecords: w,
    async changeLanguage(_) {
      i.getPendingLanguage() === _ && i.getLanguage() === _ || (i.setPendingLanguage(_), i.isRunning() && await m(_), _ === i.getPendingLanguage() && (i.setLanguage(_), await a.setStoredLanguage(_)));
    },
    async addActiveNs(_, A) {
      A || i.addActiveNs(_), i.isRunning() && await m(void 0, _);
    },
    loadRecords(_) {
      return o.loadRecords(_, T.isDev());
    },
    async loadRecord(_) {
      return (await T.loadRecords([_]))[0];
    },
    isLoading(_) {
      return o.isLoading(i.getLanguage(), _);
    },
    isLoaded(_) {
      const A = i.getLanguage();
      if (!A)
        return !1;
      const U = i.getFallbackLangs(A), G = d(_), W = [];
      return U.forEach((V) => {
        G.forEach((v) => {
          o.exists({ language: V, namespace: v }) || W.push({ language: V, namespace: v });
        });
      }), W.length === 0;
    },
    t: (..._) => {
      const A = et(..._), U = p(A);
      return a.formatTranslation(Object.assign(Object.assign({}, A), { translation: U }));
    },
    isDev() {
      return !!(i.getInitialOptions().apiKey && i.getInitialOptions().apiUrl);
    },
    run() {
      return y(), i.isRunning() || (i.setRunning(!0), a.run(), l = E()), Promise.resolve(l);
    },
    stop() {
      i.isRunning() && (a.stop(), i.setRunning(!1));
    }
  }));
  return T;
}
function Ui(e) {
  const t = Fi({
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
const Gi = () => {
  const e = {
    plugins: [],
    options: {}
  }, t = Object.freeze({
    use(n) {
      return e.plugins.push(n), t;
    },
    updateDefaults(n) {
      return e.options = Lt(e.options, n), t;
    },
    init(n) {
      const r = Ui(Lt(e.options, n));
      return e.plugins.forEach(r.addPlugin), r;
    }
  });
  return t;
}, Gn = 0, St = 1, $i = 2;
let Vi = class extends Error {
  constructor(t, n, r) {
    let i, a = "";
    t === Gn ? i = "Empty parameter" : t === St ? (i = "Unexpected character", a = "Did you forget to use FormatIcu to render ICU message syntax?") : i = "Unexpected end", super(`Tolgee parser: ${i} at ${n} in "${r}"` + (a ? `
` + a : "")), this.code = t, this.index = n;
  }
};
function un(e) {
  return /\s/.test(e);
}
const Te = 0, Ot = 1, Ze = 2, vt = 3, bt = 4, ji = /* @__PURE__ */ new Set([
  Ze,
  Ot,
  Te
]), Bt = "'", zi = /* @__PURE__ */ new Set(["{", "}", Bt]), qi = (e) => /[0-9a-zA-Z_]/.test(e);
function Wi(e) {
  let t = Te, n = "", r = "", i = "";
  const a = [], o = [];
  let l = 0;
  function u(f) {
    throw new Vi(f, l, e);
  }
  const s = () => {
    a.push(n), n = "";
  }, c = () => {
    qi(i) || u(St), r += i;
  }, d = () => {
    r === "" && u(Gn), o.push(r), r = "";
  };
  for (l = 0; l < e.length; l++)
    switch (i = e[l], t) {
      case Te:
        i === Bt ? (n += i, t = Ot) : i === "{" ? (s(), t = vt) : (n += i, t = Te);
        break;
      case Ot:
        zi.has(i) ? (n = n.slice(0, -1) + i, t = Ze) : (n += i, t = Te);
        break;
      case Ze:
        i === Bt ? t = Te : (n += i, t = Ze);
        break;
      case vt:
        i === "}" ? (d(), t = Te) : un(i) ? r !== "" && (d(), t = bt) : (c(), t = vt);
        break;
      case bt:
        i == "}" ? t = Te : un(i) ? t = bt : u(St);
    }
  return ji.has(t) || u($i), s(), [a, o];
}
function Xi(e, t) {
  const [n, r] = Wi(e), i = [n[0]];
  for (let a = 1; a < n.length; a++) {
    const o = t == null ? void 0 : t[r[a - 1]];
    if (o === void 0)
      throw new Error(`Missing parameter "${r[a - 1]}" in "${e}"`);
    i.push(String(o)), i.push(n[a]);
  }
  return i.join("");
}
function Zi() {
  return {
    format: ({ translation: e, params: t }) => Xi(e, t)
  };
}
const Yi = () => (e, t) => (t.setFinalFormatter(Zi()), e);
var _t = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, cn = {};
(function(e) {
  function t(p, E) {
    var h;
    return p instanceof Buffer ? h = p : h = Buffer.from(p.buffer, p.byteOffset, p.byteLength), h.toString(E);
  }
  var n = function(p) {
    return Buffer.from(p);
  };
  function r(p) {
    for (var E = 0, h = Math.min(256 * 256, p.length + 1), y = new Uint16Array(h), T = [], _ = 0; ; ) {
      var A = E < p.length;
      if (!A || _ >= h - 1) {
        var U = y.subarray(0, _), G = U;
        if (T.push(String.fromCharCode.apply(null, G)), !A)
          return T.join("");
        p = p.subarray(E), E = 0, _ = 0;
      }
      var W = p[E++];
      if ((W & 128) === 0)
        y[_++] = W;
      else if ((W & 224) === 192) {
        var V = p[E++] & 63;
        y[_++] = (W & 31) << 6 | V;
      } else if ((W & 240) === 224) {
        var V = p[E++] & 63, v = p[E++] & 63;
        y[_++] = (W & 31) << 12 | V << 6 | v;
      } else if ((W & 248) === 240) {
        var V = p[E++] & 63, v = p[E++] & 63, N = p[E++] & 63, C = (W & 7) << 18 | V << 12 | v << 6 | N;
        C > 65535 && (C -= 65536, y[_++] = C >>> 10 & 1023 | 55296, C = 56320 | C & 1023), y[_++] = C;
      }
    }
  }
  function i(p) {
    for (var E = 0, h = p.length, y = 0, T = Math.max(32, h + (h >>> 1) + 7), _ = new Uint8Array(T >>> 3 << 3); E < h; ) {
      var A = p.charCodeAt(E++);
      if (A >= 55296 && A <= 56319) {
        if (E < h) {
          var U = p.charCodeAt(E);
          (U & 64512) === 56320 && (++E, A = ((A & 1023) << 10) + (U & 1023) + 65536);
        }
        if (A >= 55296 && A <= 56319)
          continue;
      }
      if (y + 4 > _.length) {
        T += 8, T *= 1 + E / p.length * 2, T = T >>> 3 << 3;
        var G = new Uint8Array(T);
        G.set(_), _ = G;
      }
      if ((A & 4294967168) === 0) {
        _[y++] = A;
        continue;
      } else if ((A & 4294965248) === 0)
        _[y++] = A >>> 6 & 31 | 192;
      else if ((A & 4294901760) === 0)
        _[y++] = A >>> 12 & 15 | 224, _[y++] = A >>> 6 & 63 | 128;
      else if ((A & 4292870144) === 0)
        _[y++] = A >>> 18 & 7 | 240, _[y++] = A >>> 12 & 63 | 128, _[y++] = A >>> 6 & 63 | 128;
      else
        continue;
      _[y++] = A & 63 | 128;
    }
    return _.slice ? _.slice(0, y) : _.subarray(0, y);
  }
  var a = "Failed to ", o = function(p, E, h) {
    if (p)
      throw new Error("".concat(a).concat(E, ": the '").concat(h, "' option is unsupported."));
  }, l = typeof Buffer == "function" && Buffer.from, u = l ? n : i;
  function s() {
    this.encoding = "utf-8";
  }
  s.prototype.encode = function(p, E) {
    return o(E && E.stream, "encode", "stream"), u(p);
  };
  function c(p) {
    var E;
    try {
      var h = new Blob([p], { type: "text/plain;charset=UTF-8" });
      E = URL.createObjectURL(h);
      var y = new XMLHttpRequest();
      return y.open("GET", E, !1), y.send(), y.responseText;
    } finally {
      E && URL.revokeObjectURL(E);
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
  var w = "construct 'TextDecoder'", m = "".concat(a, " ").concat(w, ": the ");
  function x(p, E) {
    o(E && E.fatal, w, "fatal"), p = p || "utf-8";
    var h;
    if (l ? h = Buffer.isEncoding(p) : h = f.indexOf(p.toLowerCase()) !== -1, !h)
      throw new RangeError("".concat(m, " encoding label provided ('").concat(p, "') is invalid."));
    this.encoding = p, this.fatal = !1, this.ignoreBOM = !1;
  }
  x.prototype.decode = function(p, E) {
    o(E && E.stream, "decode", "stream");
    var h;
    return p instanceof Uint8Array ? h = p : p.buffer instanceof ArrayBuffer ? h = new Uint8Array(p.buffer) : h = new Uint8Array(p), g(h, this.encoding);
  }, e.TextEncoder = e.TextEncoder || s, e.TextDecoder = e.TextDecoder || x;
})(typeof window < "u" ? window : _t);
const Ki = /* @__PURE__ */ wi({
  __proto__: null,
  default: cn
}, [cn]);
(nn = console.assert) == null || nn.call(console, Ki);
function Ji(e, t) {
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
function Qi({
  message: e,
  recievingMessage: t,
  data: n,
  attempts: r = 1,
  timeout: i = 300
}) {
  let a = !1;
  const o = () => new Promise((u, s) => {
    const c = Ji(t, f);
    window.postMessage({ type: e, data: n }, window.origin);
    const d = setTimeout(w, i);
    function f(m) {
      clearTimeout(d), g(), u(m);
    }
    function g() {
      c.unsubscribe();
    }
    function w() {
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
function ea() {
  let e;
  async function t(n) {
    e == null || e();
    const { cancel: r, promise: i } = Qi({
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
const ta = "tolgee-in-context-tools.umd.min.js", na = "@tolgee/in-context-tools", ra = "InContextTools", ia = "https://cdn.jsdelivr.net/npm";
function aa(e) {
  return new Promise((t, n) => {
    const r = document.createElement("script");
    r.src = e, r.addEventListener("load", () => t()), r.addEventListener("error", (i) => n(i.error)), document.head.appendChild(r);
  });
}
let yt = null;
function oa(e) {
  return yt || (yt = aa(
    `${ia}/@tolgee/web@${e}/dist/${ta}`
  ).then(() => window[na][ra])), yt;
}
const $n = "__tolgee_apiKey", Vn = "__tolgee_apiUrl";
function dn() {
  const e = sessionStorage.getItem($n) || void 0, t = sessionStorage.getItem(Vn) || void 0;
  if (!(!e || !t))
    return {
      apiKey: e,
      apiUrl: t
    };
}
function sa() {
  sessionStorage.removeItem($n), sessionStorage.removeItem(Vn);
}
function la(e) {
  document.readyState !== "loading" ? Promise.resolve().then(() => {
    e();
  }) : document.addEventListener && document.addEventListener("DOMContentLoaded", e);
}
let jn = () => (e) => e;
const ua = () => {
  if (typeof window > "u")
    return !1;
  try {
    return typeof sessionStorage < "u" && sessionStorage;
  } catch (e) {
    return console.error("sessionStorage not available", e), !1;
  }
};
ua() && (jn = () => (e) => {
  const t = ea(), n = () => ({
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
    const a = await oa(
      "prerelease"
    );
    return (o) => {
      const l = dn();
      return o.addPlugin(a({ credentials: l })), o;
    };
  };
  return e.on("running", ({ value: a }) => {
    a && la(() => {
      t.update(n()).catch(sa);
    });
  }), dn() && r().then((a) => {
    e.addPlugin(a);
  }).catch((a) => {
    console.error("Tolgee: Failed to load in-context tools"), console.error(a);
  }), e;
});
const ca = (e, t, n, r) => {
  var i = r, { signal: a } = i, o = Rn(i, ["signal"]);
  const l = new AbortController();
  return new Promise((u, s) => {
    const c = e(t, Pe({ signal: l.signal }, o));
    let d = !1;
    function f(m) {
      !d && u(m), d = !0;
    }
    function g(m) {
      !d && s(m), d = !0;
    }
    function w() {
      const m = new Error(`TIMEOUT: ${t}`);
      l.abort(m), g(m);
    }
    if (a && a.addEventListener("abort", w), n !== void 0) {
      const m = setTimeout(w, n);
      c.finally(() => clearTimeout(m));
    }
    c.catch(g).then(f);
  });
};
function fn(e) {
  return e.endsWith("/") ? e.slice(0, -1) : e;
}
const da = ({ namespace: e, language: t, prefix: n }) => e ? `${fn(n)}/${e}/${t}.json` : `${fn(n)}/${t}.json`;
function fa(e) {
  return e.json();
}
const hn = {
  prefix: "/i18n",
  getPath: da,
  getData: fa,
  headers: {
    Accept: "application/json"
  },
  timeout: void 0,
  fallbackOnFail: !1
};
function ha(e) {
  const t = Ei(Pe(Pe({}, hn), e), {
    headers: Pe(Pe({}, hn.headers), e == null ? void 0 : e.headers)
  }), {
    prefix: n,
    getPath: r,
    getData: i,
    headers: a,
    timeout: o,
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
    async getRecord({ namespace: s, language: c, fetch: d }) {
      const f = r({
        namespace: s,
        language: c,
        prefix: n
      });
      try {
        const g = await ca(d, f, o, Pe({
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
const ga = (e) => (t, n) => (n.addBackend(ha(e)), t);
function pa() {
  return Gi().use(jn());
}
const ma = () => (e) => e;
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
    const t = qt("tolgeeContext");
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
    Wt(() => {
      t.value.isInitialRender = !1;
    });
    const r = ee(!n.value.isLoaded());
    return Ir(() => {
      n.value.run().finally(() => {
        r.value = !1;
      });
    }), Cn(() => {
      n.value.stop();
    }), { isLoading: r };
  },
  render() {
    var e, t, n, r;
    return this.isLoading ? ((r = (n = this.$slots).fallback) === null || r === void 0 ? void 0 : r.call(n)) || this.fallback || null : (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
});
const zn = (e) => {
  const t = Dn(e), n = qt("tolgeeContext"), r = I(() => n.value.tolgee);
  if (!r.value)
    throw new Error("Tolgee instance not provided");
  const i = ee(u()), a = r.value.onNsUpdate(() => {
    i.value = u(), o.value = !r.value.isLoaded(t);
  });
  a.subscribeNs(t), r.value.addActiveNs(t), Cn(() => {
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
    const { t: e } = zn();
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
const ot = (e) => {
  const { t, isLoading: n } = zn(e);
  return { t: I(() => (...i) => {
    const a = et(...i);
    return t.value(a);
  }), isLoading: n };
}, va = {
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
        const u = et(...l);
        return n.t(Object.assign({}, u));
      } }), o = () => Object.assign(Object.assign({}, i.value.tolgee), { t: (...l) => {
        const u = et(...l);
        return n.t(Object.assign(Object.assign({}, u), { noWrap: !0 }));
      } });
      i.value.tolgee = o(), Fe(() => i.value.isInitialRender, (l) => {
        l || (i.value.tolgee = a());
      });
    }
    i.value.tolgee.on("cache", () => {
      i.value.tolgee = Object.freeze(Object.assign({}, i.value.tolgee));
    }), e.config.globalProperties.$t = (...a) => i.value.tolgee.t(...a), e.config.globalProperties.$tolgee = i.value.tolgee;
  }
}, ba = ["disabled", "aria-label"], _a = {
  key: 0,
  class: "gs-copy-button__label"
}, ya = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, Ea = 2e3, wa = /* @__PURE__ */ Z({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, r = t, { t: i } = ot(), a = ee("idle");
    let o, l = !1;
    const u = I(() => n.disabled || n.text === ""), s = I(() => !n.label), c = I(() => ({
      idle: n.label || i.value("copy"),
      copied: i.value("copied"),
      failed: i.value("copy_failed")
    })), d = I(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[a.value]
    );
    function f(w) {
      a.value = w, clearTimeout(o), o = setTimeout(() => a.value = "idle", Ea);
    }
    async function g() {
      var w;
      if (!u.value) {
        try {
          if (!((w = navigator.clipboard) != null && w.writeText)) throw new Error("Clipboard API is not available");
          await navigator.clipboard.writeText(n.text);
        } catch (m) {
          if (l) return;
          f("failed"), r("error", m);
          return;
        }
        l || (f("copied"), r("copied"));
      }
    }
    return Ln(() => {
      l = !0, clearTimeout(o);
    }), (w, m) => (L(), H("button", {
      type: "button",
      class: re([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${a.value}`,
        { "gs-copy-button--icon-only": s.value }
      ]),
      disabled: u.value,
      "aria-label": s.value ? Y(i)("copy") : void 0,
      onClick: g
    }, [
      j(Y(Oe), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: F(() => [
          Ee(z(d.value), 1)
        ]),
        _: 1
      }),
      s.value ? Q("", !0) : (L(), H("span", _a, [
        (L(!0), H(he, null, me(c.value, (x, p) => (L(), H("span", {
          key: p,
          class: re([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": p === a.value }
          ])
        }, z(x), 3))), 128))
      ])),
      D("span", ya, z(a.value === "idle" ? "" : c.value[a.value]), 1)
    ], 10, ba));
  }
}), qn = /* @__PURE__ */ ne(wa, [["__scopeId", "data-v-cca9e044"]]), xa = { class: "gs-code-block__header" }, Ta = {
  key: 0,
  class: "gs-code-block__title"
}, Na = { class: "gs-code-block__pre" }, Aa = /* @__PURE__ */ Z({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e, { t: n } = ot();
    return (r, i) => (L(), H("div", {
      class: re(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      D("div", xa, [
        t.title ? (L(), H("span", Ta, z(t.title), 1)) : Q("", !0),
        j(qn, {
          class: "gs-code-block__copy",
          text: t.code,
          label: Y(n)("copy"),
          size: "small",
          onCopied: i[0] || (i[0] = (a) => r.$emit("copied")),
          onError: i[1] || (i[1] = (a) => r.$emit("error", a))
        }, null, 8, ["text", "label"])
      ]),
      D("pre", Na, [
        D("code", null, z(t.code), 1)
      ])
    ], 2));
  }
}), Ca = /* @__PURE__ */ ne(Aa, [["__scopeId", "data-v-0e5a9a88"]]), La = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], Sa = {
  key: 0,
  class: "gs-color-picker-label"
}, Oa = /* @__PURE__ */ Z({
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
    const n = e, r = t, { t: i } = ot(), a = I(() => n.placeholder ?? i.value("select_a_color")), o = I(
      () => {
        var f;
        return (f = n.colorModes) != null && f.length ? n.colorModes : ["hex"];
      }
    ), l = I(
      () => n.modelValue ? i.value("color_picker_open", { color: n.modelValue }) : i.value("color_picker_open_empty")
    ), u = I(
      () => n.label ? i.value("color_picker_for", { label: n.label }) : i.value("color_picker")
    ), s = ee(!1);
    function c() {
      n.disabled || (s.value = !0);
    }
    function d(f) {
      var g;
      r("update:modelValue", ""), (g = f.currentTarget.closest(".gs-color-picker")) == null || g.focus();
    }
    return (f, g) => (L(), K(Y(On), {
      modelValue: s.value,
      "onUpdate:modelValue": g[3] || (g[3] = (w) => s.value = w),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: F(({ props: w }) => [
        D("div", we({
          "aria-disabled": e.disabled || void 0,
          "aria-label": l.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, w, {
          onClick: g[1] || (g[1] = Be(() => {
          }, ["stop"])),
          onKeydown: [
            Ue(Be(c, ["prevent"]), ["enter"]),
            Ue(Be(c, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (L(), H("label", Sa, z(e.label), 1)) : Q("", !0),
          j(Y(Wr), {
            "aria-label": e.label || a.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: a.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": g[0] || (g[0] = (m) => r("update:modelValue", m))
          }, it({
            prepend: F(() => [
              D("div", {
                style: pe({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: F(() => [
                j(Y(Oe), {
                  "aria-label": Y(i)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: Be(d, ["stop"]),
                  onKeydown: [
                    Ue(Be(d, ["prevent", "stop"]), ["enter"]),
                    Ue(Be(d, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, La)
      ]),
      default: F(() => [
        j(Y(jr), null, {
          default: F(() => [
            j(Y(zr), { class: "pa-0" }, {
              default: F(() => [
                j(Y(qr), {
                  "aria-label": u.value,
                  "model-value": e.modelValue,
                  modes: o.value,
                  "onUpdate:modelValue": g[2] || (g[2] = (w) => r("update:modelValue", w))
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
}), Ba = /* @__PURE__ */ ne(Oa, [["__scopeId", "data-v-3fb49d05"]]), Pa = { class: "gs-calendar__header" }, Ia = { class: "gs-calendar__body" }, Ha = 10, Ra = 5, Da = /* @__PURE__ */ Z({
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
    function i(v, N) {
      if (!v) return;
      const C = typeof v == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(v) : null, O = C ? new Date(+C[1], +C[2] - 1, +C[3]) : new Date(v);
      if (!Number.isNaN(O.getTime()))
        return N === "start" ? new Date(O.getFullYear(), O.getMonth(), O.getDate()) : new Date(O.getFullYear(), O.getMonth(), O.getDate(), 23, 59, 59, 999);
    }
    const a = I(() => i(n.min, "start")), o = I(() => i(n.max, "end")), l = I(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), u = I(() => {
      const [v] = l.value, N = l.value[l.value.length - 1];
      if (!n.range || l.value.length < 2) return l.value;
      const C = [];
      for (const O = new Date(v); O <= N; O.setDate(O.getDate() + 1))
        C.push(new Date(O.getFullYear(), O.getMonth(), O.getDate()));
      return C;
    });
    function s() {
      const v = l.value[0] ?? /* @__PURE__ */ new Date();
      return a.value && v < a.value ? a.value : o.value && v > o.value ? o.value : v;
    }
    const c = ee(s().getMonth()), d = ee(s().getFullYear()), f = ee("days"), g = I(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), w = (/* @__PURE__ */ new Date()).getFullYear(), m = I(() => a.value ?? new Date(w - Ha, 0, 1)), x = I(() => o.value ?? new Date(w + Ra, 11, 31)), p = I(
      () => !a.value || new Date(d.value, c.value, 1) > a.value
    ), E = I(
      () => !o.value || new Date(d.value, c.value + 1, 1) <= o.value
    );
    function h(v, N) {
      if (!n.allowedDates) return !0;
      for (const C = new Date(v); C <= N; C.setDate(C.getDate() + 1))
        if (n.allowedDates(new Date(C))) return !0;
      return !1;
    }
    const y = (v) => h(new Date(d.value, v, 1), new Date(d.value, v + 1, 0)), T = (v) => h(new Date(v, 0, 1), new Date(v, 11, 31));
    function _(v) {
      f.value = f.value === v ? "days" : v;
    }
    function A(v) {
      const N = new Date(d.value, c.value + v, 1);
      c.value = N.getMonth(), d.value = N.getFullYear();
    }
    function U(v) {
      c.value = v, f.value = "days";
    }
    function G(v) {
      d.value = v, f.value = "days";
    }
    function W(v) {
      v.stopPropagation();
    }
    function V(v) {
      const N = [].concat(v).map((O) => new Date(O));
      if (!n.range) {
        N[0] && r("update:modelValue", N[0]);
        return;
      }
      const [C] = l.value;
      if (!N.length && l.value.length === 1 && C) {
        const O = new Date(C.getFullYear(), C.getMonth(), C.getDate(), 23, 59, 59, 999);
        r("update:modelValue", [C, O]);
      } else r("update:modelValue", N);
    }
    return (v, N) => (L(), K(ni, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: Ue(W, ["enter"])
    }, {
      default: F(() => [
        D("div", Pa, [
          j(qe, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: N[0] || (N[0] = (C) => _("months"))
          }, {
            default: F(() => [
              Ee(z(g.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          j(qe, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: N[1] || (N[1] = (C) => _("years"))
          }, {
            default: F(() => [
              Ee(z(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          j(ti),
          D("div", {
            class: re(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            j(qe, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !p.value,
              onClick: N[2] || (N[2] = (C) => A(-1))
            }, null, 8, ["disabled"]),
            j(qe, {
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
        D("div", Ia, [
          f.value === "months" ? (L(), K(Jr, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: a.value,
            max: o.value,
            "allowed-months": y,
            color: "green",
            "onUpdate:modelValue": U
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (L(), K(Qr, {
            key: 1,
            "model-value": d.value,
            min: m.value,
            max: x.value,
            "allowed-years": T,
            color: "green",
            "onUpdate:modelValue": G
          }, null, 8, ["model-value", "min", "max"])) : (L(), K(ei, {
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
            "onUpdate:month": N[4] || (N[4] = (C) => c.value = C),
            "onUpdate:year": N[5] || (N[5] = (C) => d.value = C)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Wn = /* @__PURE__ */ ne(Da, [["__scopeId", "data-v-8259688d"]]), ka = ["aria-busy"], Ma = { class: "gs-filter__title" }, Fa = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], Ua = { class: "gs-filter__title" }, gn = 48, Ga = /* @__PURE__ */ Z({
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
    function i(h, y) {
      if (h.date) return c(h, y.currentTarget);
      h.value !== n.modelValue && r("update:modelValue", h.value);
    }
    const a = ee(null), o = ee(), l = ee(null), u = I(() => n.categories.some((h) => h.date)), s = I({
      get: () => !!a.value,
      set: (h) => {
        h || (a.value = null);
      }
    });
    function c(h, y) {
      o.value = y, l.value = h.value === n.modelValue ? n.date : null, a.value = h;
    }
    Fe(a, (h, y) => {
      var T, _;
      h || !y || (T = document.activeElement) != null && T.closest(".gs-filter__calendar") && ((_ = o.value) == null || _.focus({ preventScroll: !0 }));
    });
    function d(h) {
      const y = a.value;
      !y || !h || (l.value = h, !(y.date === "range" && (!Array.isArray(h) || h.length < 2)) && (r("update:date", h), y.value !== n.modelValue && r("update:modelValue", y.value), a.value = null));
    }
    const f = I(
      () => n.categories.length ? n.categories : [1, 2, 3].map((h) => ({ title: "", value: `placeholder-${h}` }))
    ), g = ee(null), w = ee(!1), m = ee(!1);
    function x() {
      const h = g.value;
      h && (w.value = h.scrollLeft > 1, m.value = h.scrollLeft + h.clientWidth < h.scrollWidth - 1);
    }
    function p(h) {
      var U, G;
      const y = g.value, T = y == null ? void 0 : y.querySelector(".gs-filter__option--active");
      if (!y || !T) return;
      const _ = T.offsetLeft, A = _ + T.offsetWidth;
      _ < y.scrollLeft ? (U = y.scrollTo) == null || U.call(y, { left: _ - gn, behavior: h }) : A > y.scrollLeft + y.clientWidth && ((G = y.scrollTo) == null || G.call(y, { left: A + gn - y.clientWidth, behavior: h }));
    }
    let E;
    return Wt(() => {
      p("auto"), x(), typeof ResizeObserver < "u" && g.value && (E = new ResizeObserver(x), E.observe(g.value));
    }), Ln(() => E == null ? void 0 : E.disconnect()), Fe(
      () => n.modelValue,
      () => p("smooth"),
      { flush: "post" }
    ), Fe(() => n.categories, x, { flush: "post" }), Fe(
      () => n.loading,
      () => {
        p("auto"), x();
      },
      { flush: "post" }
    ), (h, y) => (L(), H("div", {
      ref_key: "root",
      ref: g,
      class: re([
        "gs-filter",
        `gs-filter--${e.variant}`,
        { "gs-filter--fade-start": w.value, "gs-filter--fade-end": m.value }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: x
    }, [
      e.loading ? (L(!0), H(he, { key: 0 }, me(f.value, (T) => (L(), H("span", {
        key: T.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        le(h.$slots, "icon", {
          category: T,
          active: !1
        }, void 0, !0),
        D("span", Ma, z(T.title), 1)
      ]))), 128)) : (L(!0), H(he, { key: 1 }, me(e.categories, (T) => {
        var _;
        return L(), H("button", {
          key: T.value,
          type: "button",
          class: re([
            "gs-filter__option",
            { "gs-filter__option--active": T.value === e.modelValue }
          ]),
          style: pe(
            T.activeColor ? { "--gs-filter-active-bg": T.activeColor } : void 0
          ),
          disabled: T.disabled,
          "aria-pressed": T.value === e.modelValue,
          "aria-haspopup": T.date ? "dialog" : void 0,
          "aria-expanded": T.date ? ((_ = a.value) == null ? void 0 : _.value) === T.value : void 0,
          onClick: (A) => i(T, A)
        }, [
          le(h.$slots, "icon", {
            category: T,
            active: T.value === e.modelValue
          }, () => [
            T.date ? (L(), K(Xt, {
              key: 0,
              icon: T.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : Q("", !0)
          ], !0),
          D("span", Ua, z(T.title), 1)
        ], 14, Fa);
      }), 128)),
      u.value ? (L(), K(Bn, {
        key: 2,
        modelValue: s.value,
        "onUpdate:modelValue": y[0] || (y[0] = (T) => s.value = T),
        target: o.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: F(() => {
          var T;
          return [
            j(Wn, {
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
      }, 8, ["modelValue", "target"])) : Q("", !0)
    ], 42, ka));
  }
}), $a = /* @__PURE__ */ ne(Ga, [["__scopeId", "data-v-cff3e71d"]]), Va = Z({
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
}), ja = { class: "gs-tabs" }, za = ["disabled", "onClick"];
function qa(e, t, n, r, i, a) {
  return L(), H("div", ja, [
    (L(!0), H(he, null, me(e.tabs, (o, l) => (L(), H("button", {
      key: l,
      class: re(["gs-tab", { active: e.modelValue === o.value }]),
      disabled: o.disabled,
      onClick: (u) => e.selectTab(o)
    }, z(o.label), 11, za))), 128))
  ]);
}
const Wa = /* @__PURE__ */ ne(Va, [["render", qa], ["__scopeId", "data-v-b020e60d"]]), Xa = ["src"], Za = /* @__PURE__ */ Z({
  name: "GsTag",
  __name: "GsTag",
  props: {
    label: {},
    backgroundColor: { default: "pastel-green" },
    icon: { default: void 0 },
    bold: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, n = I(() => t.backgroundColor === "black" ? "var(--ui-white)" : "var(--ui-black)"), r = I(() => {
      switch (t.backgroundColor) {
        case "black":
          return "var(--ui-white)";
        case "grey":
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
        default:
          return "var(--project-pastel-green)";
      }
    });
    return (a, o) => (L(), H("div", {
      style: pe({
        backgroundColor: `${i.value}`,
        gap: e.label ? "4px" : "0"
      }),
      class: "gs-tag"
    }, [
      e.icon && e.icon.startsWith("mdi") ? (L(), K(Xt, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: pe({ color: r.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (L(), H("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Xa)) : Q("", !0),
      D("span", {
        style: pe({ color: n.value, fontWeight: e.bold ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, z(e.label), 5)
    ], 4));
  }
}), Ya = /* @__PURE__ */ ne(Za, [["__scopeId", "data-v-6b4861a9"]]), Ka = /* @__PURE__ */ Z({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (L(), K(ri, we({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), it({ _: 2 }, [
      me(t.$slots, (r, i) => ({
        name: i,
        fn: F((a) => [
          le(t.$slots, i, Hr(Rr(a ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Ja = /* @__PURE__ */ ne(Ka, [["__scopeId", "data-v-8b972813"]]), Qa = /* @__PURE__ */ Z({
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
    return (r, i) => (L(), H("hr", {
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
}), eo = /* @__PURE__ */ ne(Qa, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var Ie = 9e15, Le = 1e9, Pt = "0123456789abcdef", tt = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", nt = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", It = {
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
}, Xn, ye, P = !0, st = "[DecimalError] ", Ce = st + "Invalid argument: ", Zn = st + "Precision limit exceeded", Yn = st + "crypto unavailable", Kn = "[object Decimal]", ie = Math.floor, J = Math.pow, to = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, no = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, ro = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, Jn = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, fe = 1e7, B = 7, io = 9007199254740991, ao = tt.length - 1, Ht = nt.length - 1, b = { toStringTag: Kn };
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
  if (e.gt(t)) throw Error(Ce + t);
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
  return n.d ? n.d[0] ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + B, r.rounding = 1, n = oo(r, rr(r, n)), r.precision = e, r.rounding = t, S(ye == 2 || ye == 3 ? n.neg() : n, e, t, !0)) : new r(1) : new r(NaN);
};
b.cubeRoot = b.cbrt = function() {
  var e, t, n, r, i, a, o, l, u, s, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (P = !1, a = c.s * J(c.s * c, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = te(c.d), e = c.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? "0" : "00"), a = J(n, 1 / 3), e = ie((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = "5e" + e : (n = a.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), r = new d(n), r.s = c.s) : r = new d(a.toString()), o = (e = d.precision) + 3; ; )
    if (l = r, u = l.times(l).times(l), s = u.plus(c), r = q(s.plus(c).times(l), s.plus(u), o + 2, 1), te(l.d).slice(0, o) === (n = te(r.d)).slice(0, o))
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
  return P = !0, S(r, e, d.rounding, t);
};
b.decimalPlaces = b.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - ie(this.e / B)) * B, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
b.dividedBy = b.div = function(e) {
  return q(this, new this.constructor(e));
};
b.dividedToIntegerBy = b.divToInt = function(e) {
  var t = this, n = t.constructor;
  return S(q(t, new n(e), 0, 1, 1), n.precision, n.rounding);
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
  n = o.precision, r = o.rounding, o.precision = n + Math.max(a.e, a.sd()) + 4, o.rounding = 1, i = a.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / ut(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = He(o, 1, a.times(t), new o(1), !0);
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
    e = 1.4 * Math.sqrt(r), e = e > 16 ? 16 : e | 0, i = i.times(1 / ut(5, e)), i = He(a, 2, i, i, !0);
    for (var o, l = new a(5), u = new a(16), s = new a(20); e--; )
      o = i.times(i), i = i.times(l.plus(o.times(u.times(o).plus(s))));
  }
  return a.precision = t, a.rounding = n, S(i, t, n, !0);
};
b.hyperbolicTangent = b.tanh = function() {
  var e, t, n = this, r = n.constructor;
  return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 7, r.rounding = 1, q(n.sinh(), n.cosh(), r.precision = e, r.rounding = t)) : new r(n.s);
};
b.inverseCosine = b.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), r = t.precision, i = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? ge(t, r, i) : new t(0) : new t(NaN) : e.isZero() ? ge(t, r + 4, i).times(0.5) : (t.precision = r + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = r, t.rounding = i, e.times(2));
};
b.inverseHyperbolicCosine = b.acosh = function() {
  var e, t, n = this, r = n.constructor;
  return n.lte(1) ? new r(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, r.rounding = 1, P = !1, n = n.times(n).minus(1).sqrt().plus(n), P = !0, r.precision = e, r.rounding = t, n.ln()) : new r(n);
};
b.inverseHyperbolicSine = b.asinh = function() {
  var e, t, n = this, r = n.constructor;
  return !n.isFinite() || n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, r.rounding = 1, P = !1, n = n.times(n).plus(1).sqrt().plus(n), P = !0, r.precision = e, r.rounding = t, n.ln());
};
b.inverseHyperbolicTangent = b.atanh = function() {
  var e, t, n, r, i = this, a = i.constructor;
  return i.isFinite() ? i.e >= 0 ? new a(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = a.precision, t = a.rounding, r = i.sd(), Math.max(r, e) < 2 * -i.e - 1 ? S(new a(i), e, t, !0) : (a.precision = n = r - i.e, i = q(i.plus(1), new a(1).minus(i), n + e, 1), a.precision = e + 4, a.rounding = 1, i = i.ln(), a.precision = e, a.rounding = t, i.times(0.5))) : new a(NaN);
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
    if (s.abs().eq(1) && d + 4 <= Ht)
      return o = ge(c, d + 4, f).times(0.25), o.s = s.s, o;
  } else {
    if (!s.s) return new c(NaN);
    if (d + 4 <= Ht)
      return o = ge(c, d + 4, f).times(0.5), o.s = s.s, o;
  }
  for (c.precision = l = d + 10, c.rounding = 1, n = Math.min(28, l / B + 2 | 0), e = n; e; --e) s = s.div(s.times(s).plus(1).sqrt().plus(1));
  for (P = !1, t = Math.ceil(l / B), r = 1, u = s.times(s), o = new c(s), i = s; e !== -1; )
    if (i = i.times(u), a = o.minus(i.div(r += 2)), i = i.times(u), o = a.plus(i.div(r += 2)), o.d[t] !== void 0) for (e = t; o.d[e] === a.d[e] && e--; ) ;
  return n && (o = o.times(2 << n - 1)), P = !0, S(o, c.precision = d, c.rounding = f, !0);
};
b.isFinite = function() {
  return !!this.d;
};
b.isInteger = b.isInt = function() {
  return !!this.d && ie(this.e / B) > this.d.length - 2;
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
  if (P = !1, l = d + g, o = Ae(s, l), r = t ? rt(c, l + 10) : Ae(e, l), u = q(o, r, l, 1), Ve(u.d, i = d, f))
    do
      if (l += 10, o = Ae(s, l), r = t ? rt(c, l + 10) : Ae(e, l), u = q(o, r, l, 1), !a) {
        +te(u.d).slice(i + 1, i + 15) + 1 == 1e14 && (u = S(u, d + 1, 0));
        break;
      }
    while (Ve(u.d, i += 10, f));
  return P = !0, S(u, d, f);
};
b.minus = b.sub = function(e) {
  var t, n, r, i, a, o, l, u, s, c, d, f, g = this, w = g.constructor;
  if (e = new w(e), !g.d || !e.d)
    return !g.s || !e.s ? e = new w(NaN) : g.d ? e.s = -e.s : e = new w(e.d || g.s !== e.s ? g : NaN), e;
  if (g.s != e.s)
    return e.s = -e.s, g.plus(e);
  if (s = g.d, f = e.d, l = w.precision, u = w.rounding, !s[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (s[0]) e = new w(g);
    else return new w(u === 3 ? -0 : 0);
    return P ? S(e, l, u) : e;
  }
  if (n = ie(e.e / B), c = ie(g.e / B), s = s.slice(), a = c - n, a) {
    for (d = a < 0, d ? (t = s, a = -a, o = f.length) : (t = f, n = c, o = s.length), r = Math.max(Math.ceil(l / B), o) + 2, a > r && (a = r, t.length = 1), t.reverse(), r = a; r--; ) t.push(0);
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
  return s[0] ? (e.d = s, e.e = lt(s, n), P ? S(e, l, u) : e) : new w(u === 3 ? -0 : 0);
};
b.modulo = b.mod = function(e) {
  var t, n = this, r = n.constructor;
  return e = new r(e), !n.d || !e.s || e.d && !e.d[0] ? new r(NaN) : !e.d || n.d && !n.d[0] ? S(new r(n), r.precision, r.rounding) : (P = !1, r.modulo == 9 ? (t = q(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = q(n, e, 0, r.modulo, 1), t = t.times(e), P = !0, n.minus(t));
};
b.naturalExponential = b.exp = function() {
  return Rt(this);
};
b.naturalLogarithm = b.ln = function() {
  return Ae(this);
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
    return c[0] || (e = new f(d)), P ? S(e, l, u) : e;
  if (a = ie(d.e / B), r = ie(e.e / B), s = s.slice(), i = a - r, i) {
    for (i < 0 ? (n = s, i = -i, o = c.length) : (n = c, r = a, o = s.length), a = Math.ceil(l / B), o = a > o ? a + 1 : o + 1, i > o && (i = o, n.length = 1), n.reverse(); i--; ) n.push(0);
    n.reverse();
  }
  for (o = s.length, i = c.length, o - i < 0 && (i = o, n = c, c = s, s = n), t = 0; i; )
    t = (s[--i] = s[i] + c[i] + t) / fe | 0, s[i] %= fe;
  for (t && (s.unshift(t), ++r), o = s.length; s[--o] == 0; ) s.pop();
  return e.d = s, e.e = lt(s, r), P ? S(e, l, u) : e;
};
b.precision = b.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ce + e);
  return n.d ? (t = Qn(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
b.round = function() {
  var e = this, t = e.constructor;
  return S(new t(e), e.e + 1, t.rounding);
};
b.sine = b.sin = function() {
  var e, t, n = this, r = n.constructor;
  return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + B, r.rounding = 1, n = lo(r, rr(r, n)), r.precision = e, r.rounding = t, S(ye > 2 ? n.neg() : n, e, t, !0)) : new r(NaN);
};
b.squareRoot = b.sqrt = function() {
  var e, t, n, r, i, a, o = this, l = o.d, u = o.e, s = o.s, c = o.constructor;
  if (s !== 1 || !l || !l[0])
    return new c(!s || s < 0 && (!l || l[0]) ? NaN : l ? o : 1 / 0);
  for (P = !1, s = Math.sqrt(+o), s == 0 || s == 1 / 0 ? (t = te(l), (t.length + u) % 2 == 0 && (t += "0"), s = Math.sqrt(t), u = ie((u + 1) / 2) - (u < 0 || u % 2), s == 1 / 0 ? t = "5e" + u : (t = s.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), r = new c(t)) : r = new c(s.toString()), n = (u = c.precision) + 3; ; )
    if (a = r, r = a.plus(q(o, a, n + 2, 1)).times(0.5), te(a.d).slice(0, n) === (t = te(r.d)).slice(0, n))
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
  return P = !0, S(r, u, c.rounding, e);
};
b.tangent = b.tan = function() {
  var e, t, n = this, r = n.constructor;
  return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 10, r.rounding = 1, n = n.sin(), n.s = 1, n = q(n, new r(1).minus(n.times(n)).sqrt(), e + 10, 0), r.precision = e, r.rounding = t, S(ye == 2 || ye == 4 ? n.neg() : n, e, t, !0)) : new r(NaN);
};
b.times = b.mul = function(e) {
  var t, n, r, i, a, o, l, u, s, c = this, d = c.constructor, f = c.d, g = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !g || !g[0])
    return new d(!e.s || f && !f[0] && !g || g && !g[0] && !f ? NaN : !f || !g ? e.s / 0 : e.s * 0);
  for (n = ie(c.e / B) + ie(e.e / B), u = f.length, s = g.length, u < s && (a = f, f = g, g = a, o = u, u = s, s = o), a = [], o = u + s, r = o; r--; ) a.push(0);
  for (r = s; --r >= 0; ) {
    for (t = 0, i = u + r; i > r; )
      l = a[i] + g[r] * f[i - r - 1] + t, a[i--] = l % fe | 0, t = l / fe | 0;
    a[i] = (a[i] + t) % fe | 0;
  }
  for (; !a[--o]; ) a.pop();
  return t ? ++n : a.shift(), e.d = a, e.e = lt(a, n), P ? S(e, d.precision, d.rounding) : e;
};
b.toBinary = function(e, t) {
  return Zt(this, 2, e, t);
};
b.toDecimalPlaces = b.toDP = function(e, t) {
  var n = this, r = n.constructor;
  return n = new r(n), e === void 0 ? n : (oe(e, 0, Le), t === void 0 ? t = r.rounding : oe(t, 0, 8), S(n, e + n.e + 1, t));
};
b.toExponential = function(e, t) {
  var n, r = this, i = r.constructor;
  return e === void 0 ? n = ve(r, !0) : (oe(e, 0, Le), t === void 0 ? t = i.rounding : oe(t, 0, 8), r = S(new i(r), e + 1, t), n = ve(r, !0, e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
b.toFixed = function(e, t) {
  var n, r, i = this, a = i.constructor;
  return e === void 0 ? n = ve(i) : (oe(e, 0, Le), t === void 0 ? t = a.rounding : oe(t, 0, 8), r = S(new a(i), e + i.e + 1, t), n = ve(r, !1, e + r.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
b.toFraction = function(e) {
  var t, n, r, i, a, o, l, u, s, c, d, f, g = this, w = g.d, m = g.constructor;
  if (!w) return new m(g);
  if (s = n = new m(1), r = u = new m(0), t = new m(r), a = t.e = Qn(w) - g.e - 1, o = a % B, t.d[0] = J(10, o < 0 ? B + o : o), e == null)
    e = a > 0 ? t : s;
  else {
    if (l = new m(e), !l.isInt() || l.lt(s)) throw Error(Ce + l);
    e = l.gt(t) ? a > 0 ? t : s : l;
  }
  for (P = !1, l = new m(te(w)), c = m.precision, m.precision = a = w.length * B * 2; d = q(l, t, 0, 1, 1), i = n.plus(d.times(r)), i.cmp(e) != 1; )
    n = r, r = i, i = s, s = u.plus(d.times(i)), u = i, i = t, t = l.minus(d.times(i)), l = i;
  return i = q(e.minus(n), r, 0, 1, 1), u = u.plus(i.times(s)), n = n.plus(i.times(r)), u.s = s.s = g.s, f = q(s, r, a, 1).minus(g).abs().cmp(q(u, n, a, 1).minus(g).abs()) < 1 ? [s, r] : [u, n], m.precision = c, P = !0, f;
};
b.toHexadecimal = b.toHex = function(e, t) {
  return Zt(this, 16, e, t);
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
  return e.d[0] ? (P = !1, n = q(n, e, 0, t, 1).times(e), P = !0, S(n)) : (e.s = n.s, n = e), n;
};
b.toNumber = function() {
  return +this;
};
b.toOctal = function(e, t) {
  return Zt(this, 8, e, t);
};
b.toPower = b.pow = function(e) {
  var t, n, r, i, a, o, l = this, u = l.constructor, s = +(e = new u(e));
  if (!l.d || !e.d || !l.d[0] || !e.d[0]) return new u(J(+l, s));
  if (l = new u(l), l.eq(1)) return l;
  if (r = u.precision, a = u.rounding, e.eq(1)) return S(l, r, a);
  if (t = ie(e.e / B), t >= e.d.length - 1 && (n = s < 0 ? -s : s) <= io)
    return i = er(u, l, n, r), e.s < 0 ? new u(1).div(i) : S(i, r, a);
  if (o = l.s, o < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (o = 1), l.e == 0 && l.d[0] == 1 && l.d.length == 1)
      return l.s = o, l;
  }
  return n = J(+l, s), t = n == 0 || !isFinite(n) ? ie(s * (Math.log("0." + te(l.d)) / Math.LN10 + l.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? o / 0 : 0) : (P = !1, u.rounding = l.s = 1, n = Math.min(12, (t + "").length), i = Rt(e.times(Ae(l, r + n)), r), i.d && (i = S(i, r + 5, 1), Ve(i.d, r, a) && (t = r + 10, i = S(Rt(e.times(Ae(l, t + n)), t), t + 5, 1), +te(i.d).slice(r + 1, r + 15) + 1 == 1e14 && (i = S(i, r + 1, 0)))), i.s = o, P = !0, u.rounding = a, S(i, r, a));
};
b.toPrecision = function(e, t) {
  var n, r = this, i = r.constructor;
  return e === void 0 ? n = ve(r, r.e <= i.toExpNeg || r.e >= i.toExpPos) : (oe(e, 1, Le), t === void 0 ? t = i.rounding : oe(t, 0, 8), r = S(new i(r), e, t), n = ve(r, e <= r.e || r.e <= i.toExpNeg, e)), r.isNeg() && !r.isZero() ? "-" + n : n;
};
b.toSignificantDigits = b.toSD = function(e, t) {
  var n = this, r = n.constructor;
  return e === void 0 ? (e = r.precision, t = r.rounding) : (oe(e, 1, Le), t === void 0 ? t = r.rounding : oe(t, 0, 8)), S(new r(n), e, t);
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
      r = e[t] + "", n = B - r.length, n && (a += Ne(n)), a += r;
    o = e[t], r = o + "", n = B - r.length, n && (a += Ne(n));
  } else if (o === 0)
    return "0";
  for (; o % 10 === 0; ) o /= 10;
  return a + o;
}
function oe(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(Ce + e);
}
function Ve(e, t, n, r) {
  var i, a, o, l;
  for (a = e[0]; a >= 10; a /= 10) --t;
  return --t < 0 ? (t += B, i = 0) : (i = Math.ceil((t + 1) / B), t %= B), a = J(10, B - t), l = e[i] % a | 0, r == null ? t < 3 ? (t == 0 ? l = l / 100 | 0 : t == 1 && (l = l / 10 | 0), o = n < 4 && l == 99999 || n > 3 && l == 49999 || l == 5e4 || l == 0) : o = (n < 4 && l + 1 == a || n > 3 && l + 1 == a / 2) && (e[i + 1] / a / 100 | 0) == J(10, t - 2) - 1 || (l == a / 2 || l == 0) && (e[i + 1] / a / 100 | 0) == 0 : t < 4 ? (t == 0 ? l = l / 1e3 | 0 : t == 1 ? l = l / 100 | 0 : t == 2 && (l = l / 10 | 0), o = (r || n < 4) && l == 9999 || !r && n > 3 && l == 4999) : o = ((r || n < 4) && l + 1 == a || !r && n > 3 && l + 1 == a / 2) && (e[i + 1] / a / 1e3 | 0) == J(10, t - 3) - 1, o;
}
function Ye(e, t, n) {
  for (var r, i = [0], a, o = 0, l = e.length; o < l; ) {
    for (a = i.length; a--; ) i[a] *= t;
    for (i[0] += Pt.indexOf(e.charAt(o++)), r = 0; r < i.length; r++)
      i[r] > n - 1 && (i[r + 1] === void 0 && (i[r + 1] = 0), i[r + 1] += i[r] / n | 0, i[r] %= n);
  }
  return i.reverse();
}
function oo(e, t) {
  var n, r, i;
  if (t.isZero()) return t;
  r = t.d.length, r < 32 ? (n = Math.ceil(r / 3), i = (1 / ut(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = He(e, 1, t.times(i), new e(1));
  for (var a = n; a--; ) {
    var o = t.times(t);
    t = o.times(o).minus(o).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var q = /* @__PURE__ */ function() {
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
    var s, c, d, f, g, w, m, x, p, E, h, y, T, _, A, U, G, W, V, v, N = r.constructor, C = r.s == i.s ? 1 : -1, O = r.d, R = i.d;
    if (!O || !O[0] || !R || !R[0])
      return new N(
        // Return NaN if either NaN, or both Infinity or 0.
        !r.s || !i.s || (O ? R && O[0] == R[0] : !R) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          O && O[0] == 0 || !R ? C * 0 : C / 0
        )
      );
    for (u ? (g = 1, c = r.e - i.e) : (u = fe, g = B, c = ie(r.e / g) - ie(i.e / g)), V = R.length, G = O.length, p = new N(C), E = p.d = [], d = 0; R[d] == (O[d] || 0); d++) ;
    if (R[d] > (O[d] || 0) && c--, a == null ? (_ = a = N.precision, o = N.rounding) : l ? _ = a + (r.e - i.e) + 1 : _ = a, _ < 0)
      E.push(1), w = !0;
    else {
      if (_ = _ / g + 2 | 0, d = 0, V == 1) {
        for (f = 0, R = R[0], _++; (d < G || f) && _--; d++)
          A = f * u + (O[d] || 0), E[d] = A / R | 0, f = A % R | 0;
        w = f || d < G;
      } else {
        for (f = u / (R[0] + 1) | 0, f > 1 && (R = e(R, f, u), O = e(O, f, u), V = R.length, G = O.length), U = V, h = O.slice(0, V), y = h.length; y < V; ) h[y++] = 0;
        v = R.slice(), v.unshift(0), W = R[0], R[1] >= u / 2 && ++W;
        do
          f = 0, s = t(R, h, V, y), s < 0 ? (T = h[0], V != y && (T = T * u + (h[1] || 0)), f = T / W | 0, f > 1 ? (f >= u && (f = u - 1), m = e(R, f, u), x = m.length, y = h.length, s = t(m, h, x, y), s == 1 && (f--, n(m, V < x ? v : R, x, u))) : (f == 0 && (s = f = 1), m = R.slice()), x = m.length, x < y && m.unshift(0), n(h, m, y, u), s == -1 && (y = h.length, s = t(R, h, V, y), s < 1 && (f++, n(h, V < y ? v : R, y, u))), y = h.length) : s === 0 && (f++, h = [0]), E[d++] = f, s && h[0] ? h[y++] = O[U] || 0 : (h = [O[U]], y = 1);
        while ((U++ < G || h[0] !== void 0) && _--);
        w = h[0] !== void 0;
      }
      E[0] || E.shift();
    }
    if (g == 1)
      p.e = c, Xn = w;
    else {
      for (d = 1, f = E[0]; f >= 10; f /= 10) d++;
      p.e = d + c * g - 1, S(p, l ? a + p.e + 1 : a, o, w);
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
      a += B, o = t, c = d[f = 0], u = c / J(10, i - o - 1) % 10 | 0;
    else if (f = Math.ceil((a + 1) / B), l = d.length, f >= l)
      if (r) {
        for (; l++ <= f; ) d.push(0);
        c = u = 0, i = 1, a %= B, o = a - B + 1;
      } else
        break e;
    else {
      for (c = l = d[f], i = 1; l >= 10; l /= 10) i++;
      a %= B, o = a - B + i, u = o < 0 ? 0 : c / J(10, i - o - 1) % 10 | 0;
    }
    if (r = r || t < 0 || d[f + 1] !== void 0 || (o < 0 ? c : c % J(10, i - o - 1)), s = n < 4 ? (u || r) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || r || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (a > 0 ? o > 0 ? c / J(10, i - o) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, s ? (t -= e.e + 1, d[0] = J(10, (B - t % B) % B), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (a == 0 ? (d.length = f, l = 1, f--) : (d.length = f + 1, l = J(10, B - a), d[f] = o > 0 ? (c / J(10, i - o) % J(10, o) | 0) * l : 0), s)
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
  return P && (e.e > g.maxE ? (e.d = null, e.e = NaN) : e.e < g.minE && (e.e = 0, e.d = [0])), e;
}
function ve(e, t, n) {
  if (!e.isFinite()) return nr(e);
  var r, i = e.e, a = te(e.d), o = a.length;
  return t ? (n && (r = n - o) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Ne(r) : o > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (a = "0." + Ne(-i - 1) + a, n && (r = n - o) > 0 && (a += Ne(r))) : i >= o ? (a += Ne(i + 1 - o), n && (r = n - i - 1) > 0 && (a = a + "." + Ne(r))) : ((r = i + 1) < o && (a = a.slice(0, r) + "." + a.slice(r)), n && (r = n - o) > 0 && (i + 1 === o && (a += "."), a += Ne(r))), a;
}
function lt(e, t) {
  var n = e[0];
  for (t *= B; n >= 10; n /= 10) t++;
  return t;
}
function rt(e, t, n) {
  if (t > ao)
    throw P = !0, n && (e.precision = n), Error(Zn);
  return S(new e(tt), t, 1, !0);
}
function ge(e, t, n) {
  if (t > Ht) throw Error(Zn);
  return S(new e(nt), t, n, !0);
}
function Qn(e) {
  var t = e.length - 1, n = t * B + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function Ne(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function er(e, t, n, r) {
  var i, a = new e(1), o = Math.ceil(r / B + 4);
  for (P = !1; ; ) {
    if (n % 2 && (a = a.times(t), mn(a.d, o) && (i = !0)), n = ie(n / 2), n === 0) {
      n = a.d.length - 1, i && a.d[n] === 0 && ++a.d[n];
      break;
    }
    t = t.times(t), mn(t.d, o);
  }
  return P = !0, a;
}
function pn(e) {
  return e.d[e.d.length - 1] & 1;
}
function tr(e, t, n) {
  for (var r, i, a = new e(t[0]), o = 0; ++o < t.length; ) {
    if (i = new e(t[o]), !i.s) {
      a = i;
      break;
    }
    r = a.cmp(i), (r === n || r === 0 && a.s === n) && (a = i);
  }
  return a;
}
function Rt(e, t) {
  var n, r, i, a, o, l, u, s = 0, c = 0, d = 0, f = e.constructor, g = f.rounding, w = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (P = !1, u = w) : u = t, l = new f(0.03125); e.e > -2; )
    e = e.times(l), d += 5;
  for (r = Math.log(J(2, d)) / Math.LN10 * 2 + 5 | 0, u += r, n = a = o = new f(1), f.precision = u; ; ) {
    if (a = S(a.times(e), u, 1), n = n.times(++c), l = o.plus(q(a, n, u, 1)), te(l.d).slice(0, u) === te(o.d).slice(0, u)) {
      for (i = d; i--; ) o = S(o.times(o), u, 1);
      if (t == null)
        if (s < 3 && Ve(o.d, u - r, g, s))
          f.precision = u += 10, n = a = l = new f(1), c = 0, s++;
        else
          return S(o, f.precision = w, g, P = !0);
      else
        return f.precision = w, o;
    }
    o = l;
  }
}
function Ae(e, t) {
  var n, r, i, a, o, l, u, s, c, d, f, g = 1, w = 10, m = e, x = m.d, p = m.constructor, E = p.rounding, h = p.precision;
  if (m.s < 0 || !x || !x[0] || !m.e && x[0] == 1 && x.length == 1)
    return new p(x && !x[0] ? -1 / 0 : m.s != 1 ? NaN : x ? 0 : m);
  if (t == null ? (P = !1, c = h) : c = t, p.precision = c += w, n = te(x), r = n.charAt(0), Math.abs(a = m.e) < 15e14) {
    for (; r < 7 && r != 1 || r == 1 && n.charAt(1) > 3; )
      m = m.times(e), n = te(m.d), r = n.charAt(0), g++;
    a = m.e, r > 1 ? (m = new p("0." + n), a++) : m = new p(r + "." + n.slice(1));
  } else
    return s = rt(p, c + 2, h).times(a + ""), m = Ae(new p(r + "." + n.slice(1)), c - w).plus(s), p.precision = h, t == null ? S(m, h, E, P = !0) : m;
  for (d = m, u = o = m = q(m.minus(1), m.plus(1), c, 1), f = S(m.times(m), c, 1), i = 3; ; ) {
    if (o = S(o.times(f), c, 1), s = u.plus(q(o, new p(i), c, 1)), te(s.d).slice(0, c) === te(u.d).slice(0, c))
      if (u = u.times(2), a !== 0 && (u = u.plus(rt(p, c + 2, h).times(a + ""))), u = q(u, new p(g), c, 1), t == null)
        if (Ve(u.d, c - w, E, l))
          p.precision = c += w, s = o = m = q(d.minus(1), d.plus(1), c, 1), f = S(m.times(m), c, 1), i = l = 1;
        else
          return S(u, p.precision = h, E, P = !0);
      else
        return p.precision = h, u;
    u = s, i += 2;
  }
}
function nr(e) {
  return String(e.s * e.s / 0);
}
function Ke(e, t) {
  var n, r, i;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r), n += +t.slice(r + 1), t = t.substring(0, r)) : n < 0 && (n = t.length), r = 0; t.charCodeAt(r) === 48; r++) ;
  for (i = t.length; t.charCodeAt(i - 1) === 48; --i) ;
  if (t = t.slice(r, i), t) {
    if (i -= r, e.e = n = n - r - 1, e.d = [], r = (n + 1) % B, n < 0 && (r += B), r < i) {
      for (r && e.d.push(+t.slice(0, r)), i -= B; r < i; ) e.d.push(+t.slice(r, r += B));
      t = t.slice(r), r = B - t.length;
    } else
      r -= i;
    for (; r--; ) t += "0";
    e.d.push(+t), P && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function so(e, t) {
  var n, r, i, a, o, l, u, s, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), Jn.test(t)) return Ke(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (no.test(t))
    n = 16, t = t.toLowerCase();
  else if (to.test(t))
    n = 2;
  else if (ro.test(t))
    n = 8;
  else
    throw Error(Ce + t);
  for (a = t.search(/p/i), a > 0 ? (u = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), o = a >= 0, r = e.constructor, o && (t = t.replace(".", ""), l = t.length, a = l - a, i = er(r, new r(n), a, a * 2)), s = Ye(t, n, fe), c = s.length - 1, a = c; s[a] === 0; --a) s.pop();
  return a < 0 ? new r(e.s * 0) : (e.e = lt(s, c), e.d = s, P = !1, o && (e = q(e, i, l * 4)), u && (e = e.times(Math.abs(u) < 54 ? J(2, u) : je.pow(2, u))), P = !0, e);
}
function lo(e, t) {
  var n, r = t.d.length;
  if (r < 3)
    return t.isZero() ? t : He(e, 2, t, t);
  n = 1.4 * Math.sqrt(r), n = n > 16 ? 16 : n | 0, t = t.times(1 / ut(5, n)), t = He(e, 2, t, t);
  for (var i, a = new e(5), o = new e(16), l = new e(20); n--; )
    i = t.times(t), t = t.times(a.plus(i.times(o.times(i).minus(l))));
  return t;
}
function He(e, t, n, r, i) {
  var a, o, l, u, s = e.precision, c = Math.ceil(s / B);
  for (P = !1, u = n.times(n), l = new e(r); ; ) {
    if (o = q(l.times(u), new e(t++ * t++), s, 1), l = i ? r.plus(o) : r.minus(o), r = q(o.times(u), new e(t++ * t++), s, 1), o = l.plus(r), o.d[c] !== void 0) {
      for (a = c; o.d[a] === l.d[a] && a--; ) ;
      if (a == -1) break;
    }
    a = l, l = r, r = o, o = a;
  }
  return P = !0, o.d.length = c + 1, o;
}
function ut(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function rr(e, t) {
  var n, r = t.s < 0, i = ge(e, e.precision, 1), a = i.times(0.5);
  if (t = t.abs(), t.lte(a))
    return ye = r ? 4 : 1, t;
  if (n = t.divToInt(i), n.isZero())
    ye = r ? 3 : 2;
  else {
    if (t = t.minus(n.times(i)), t.lte(a))
      return ye = pn(n) ? r ? 2 : 3 : r ? 4 : 1, t;
    ye = pn(n) ? r ? 1 : 4 : r ? 3 : 2;
  }
  return t.minus(i).abs();
}
function Zt(e, t, n, r) {
  var i, a, o, l, u, s, c, d, f, g = e.constructor, w = n !== void 0;
  if (w ? (oe(n, 1, Le), r === void 0 ? r = g.rounding : oe(r, 0, 8)) : (n = g.precision, r = g.rounding), !e.isFinite())
    c = nr(e);
  else {
    for (c = ve(e), o = c.indexOf("."), w ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, o >= 0 && (c = c.replace(".", ""), f = new g(1), f.e = c.length - o, f.d = Ye(ve(f), 10, i), f.e = f.d.length), d = Ye(c, 10, i), a = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = w ? "0p+0" : "0";
    else {
      if (o < 0 ? a-- : (e = new g(e), e.d = d, e.e = a, e = q(e, f, n, r, 0, i), d = e.d, a = e.e, s = Xn), o = d[n], l = i / 2, s = s || d[n + 1] !== void 0, s = r < 4 ? (o !== void 0 || s) && (r === 0 || r === (e.s < 0 ? 3 : 2)) : o > l || o === l && (r === 4 || s || r === 6 && d[n - 1] & 1 || r === (e.s < 0 ? 8 : 7)), d.length = n, s)
        for (; ++d[--n] > i - 1; )
          d[n] = 0, n || (++a, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (o = 0, c = ""; o < u; o++) c += Pt.charAt(d[o]);
      if (w) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (o = t == 16 ? 4 : 3, --u; u % o; u++) c += "0";
            for (d = Ye(c, i, t), u = d.length; !d[u - 1]; --u) ;
            for (o = 1, c = "1."; o < u; o++) c += Pt.charAt(d[o]);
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
function uo(e) {
  return new this(e).abs();
}
function co(e) {
  return new this(e).acos();
}
function fo(e) {
  return new this(e).acosh();
}
function ho(e, t) {
  return new this(e).plus(t);
}
function go(e) {
  return new this(e).asin();
}
function po(e) {
  return new this(e).asinh();
}
function mo(e) {
  return new this(e).atan();
}
function vo(e) {
  return new this(e).atanh();
}
function bo(e, t) {
  e = new this(e), t = new this(t);
  var n, r = this.precision, i = this.rounding, a = r + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = ge(this, a, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? ge(this, r, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = ge(this, a, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, n = this.atan(q(e, t, a, 1)), t = ge(this, a, 1), this.precision = r, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(q(e, t, a, 1)), n;
}
function _o(e) {
  return new this(e).cbrt();
}
function yo(e) {
  return S(e = new this(e), e.e + 1, 2);
}
function Eo(e, t, n) {
  return new this(e).clamp(t, n);
}
function wo(e) {
  if (!e || typeof e != "object") throw Error(st + "Object expected");
  var t, n, r, i = e.defaults === !0, a = [
    "precision",
    1,
    Le,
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
    if (n = a[t], i && (this[n] = It[n]), (r = e[n]) !== void 0)
      if (ie(r) === r && r >= a[t + 1] && r <= a[t + 2]) this[n] = r;
      else throw Error(Ce + n + ": " + r);
  if (n = "crypto", i && (this[n] = It[n]), (r = e[n]) !== void 0)
    if (r === !0 || r === !1 || r === 0 || r === 1)
      if (r)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(Yn);
      else
        this[n] = !1;
    else
      throw Error(Ce + n + ": " + r);
  return this;
}
function xo(e) {
  return new this(e).cos();
}
function To(e) {
  return new this(e).cosh();
}
function ir(e) {
  var t, n, r;
  function i(a) {
    var o, l, u, s = this;
    if (!(s instanceof i)) return new i(a);
    if (s.constructor = i, vn(a)) {
      s.s = a.s, P ? !a.d || a.e > i.maxE ? (s.e = NaN, s.d = null) : a.e < i.minE ? (s.e = 0, s.d = [0]) : (s.e = a.e, s.d = a.d.slice()) : (s.e = a.e, s.d = a.d ? a.d.slice() : a.d);
      return;
    }
    if (u = typeof a, u === "number") {
      if (a === 0) {
        s.s = 1 / a < 0 ? -1 : 1, s.e = 0, s.d = [0];
        return;
      }
      if (a < 0 ? (a = -a, s.s = -1) : s.s = 1, a === ~~a && a < 1e7) {
        for (o = 0, l = a; l >= 10; l /= 10) o++;
        P ? o > i.maxE ? (s.e = NaN, s.d = null) : o < i.minE ? (s.e = 0, s.d = [0]) : (s.e = o, s.d = [a]) : (s.e = o, s.d = [a]);
        return;
      }
      if (a * 0 !== 0) {
        a || (s.s = NaN), s.e = NaN, s.d = null;
        return;
      }
      return Ke(s, a.toString());
    }
    if (u === "string")
      return (l = a.charCodeAt(0)) === 45 ? (a = a.slice(1), s.s = -1) : (l === 43 && (a = a.slice(1)), s.s = 1), Jn.test(a) ? Ke(s, a) : so(s, a);
    if (u === "bigint")
      return a < 0 ? (a = -a, s.s = -1) : s.s = 1, Ke(s, a.toString());
    throw Error(Ce + a);
  }
  if (i.prototype = b, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = wo, i.clone = ir, i.isDecimal = vn, i.abs = uo, i.acos = co, i.acosh = fo, i.add = ho, i.asin = go, i.asinh = po, i.atan = mo, i.atanh = vo, i.atan2 = bo, i.cbrt = _o, i.ceil = yo, i.clamp = Eo, i.cos = xo, i.cosh = To, i.div = No, i.exp = Ao, i.floor = Co, i.hypot = Lo, i.ln = So, i.log = Oo, i.log10 = Po, i.log2 = Bo, i.max = Io, i.min = Ho, i.mod = Ro, i.mul = Do, i.pow = ko, i.random = Mo, i.round = Fo, i.sign = Uo, i.sin = Go, i.sinh = $o, i.sqrt = Vo, i.sub = jo, i.sum = zo, i.tan = qo, i.tanh = Wo, i.trunc = Xo, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (r = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < r.length; ) e.hasOwnProperty(n = r[t++]) || (e[n] = this[n]);
  return i.config(e), i;
}
function No(e, t) {
  return new this(e).div(t);
}
function Ao(e) {
  return new this(e).exp();
}
function Co(e) {
  return S(e = new this(e), e.e + 1, 3);
}
function Lo() {
  var e, t, n = new this(0);
  for (P = !1, e = 0; e < arguments.length; )
    if (t = new this(arguments[e++]), t.d)
      n.d && (n = n.plus(t.times(t)));
    else {
      if (t.s)
        return P = !0, new this(1 / 0);
      n = t;
    }
  return P = !0, n.sqrt();
}
function vn(e) {
  return e instanceof je || e && e.toStringTag === Kn || !1;
}
function So(e) {
  return new this(e).ln();
}
function Oo(e, t) {
  return new this(e).log(t);
}
function Bo(e) {
  return new this(e).log(2);
}
function Po(e) {
  return new this(e).log(10);
}
function Io() {
  return tr(this, arguments, -1);
}
function Ho() {
  return tr(this, arguments, 1);
}
function Ro(e, t) {
  return new this(e).mod(t);
}
function Do(e, t) {
  return new this(e).mul(t);
}
function ko(e, t) {
  return new this(e).pow(t);
}
function Mo(e) {
  var t, n, r, i, a = 0, o = new this(1), l = [];
  if (e === void 0 ? e = this.precision : oe(e, 1, Le), r = Math.ceil(e / B), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(r)); a < r; )
        i = t[a], i >= 429e7 ? t[a] = crypto.getRandomValues(new Uint32Array(1))[0] : l[a++] = i % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(r *= 4); a < r; )
        i = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (l.push(i % 1e7), a += 4);
      a = r / 4;
    } else
      throw Error(Yn);
  else for (; a < r; ) l[a++] = Math.random() * 1e7 | 0;
  for (r = l[--a], e %= B, r && e && (i = J(10, B - e), l[a] = (r / i | 0) * i); l[a] === 0; a--) l.pop();
  if (a < 0)
    n = 0, l = [0];
  else {
    for (n = -1; l[0] === 0; n -= B) l.shift();
    for (r = 1, i = l[0]; i >= 10; i /= 10) r++;
    r < B && (n -= B - r);
  }
  return o.e = n, o.d = l, o;
}
function Fo(e) {
  return S(e = new this(e), e.e + 1, this.rounding);
}
function Uo(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function Go(e) {
  return new this(e).sin();
}
function $o(e) {
  return new this(e).sinh();
}
function Vo(e) {
  return new this(e).sqrt();
}
function jo(e, t) {
  return new this(e).sub(t);
}
function zo() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (P = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return P = !0, S(n, this.precision, this.rounding);
}
function qo(e) {
  return new this(e).tan();
}
function Wo(e) {
  return new this(e).tanh();
}
function Xo(e) {
  return S(e = new this(e), e.e + 1, 1);
}
b[Symbol.for("nodejs.util.inspect.custom")] = b.toString;
b[Symbol.toStringTag] = "Decimal";
var je = b.constructor = ir(It);
tt = new je(tt);
nt = new je(nt);
var Dt = function(e, t) {
  return Dt = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (n[i] = r[i]);
  }, Dt(e, t);
};
function ct(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Dt(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var $ = function() {
  return $ = Object.assign || function(t) {
    for (var n, r = 1, i = arguments.length; r < i; r++) {
      n = arguments[r];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
    }
    return t;
  }, $.apply(this, arguments);
};
function Zo(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
  return n;
}
function Et(e, t, n) {
  if (arguments.length === 2) for (var r = 0, i = t.length, a; r < i; r++)
    (a || !(r in t)) && (a || (a = Array.prototype.slice.call(t, 0, r)), a[r] = t[r]);
  return e.concat(a || Array.prototype.slice.call(t));
}
function wt(e, t) {
  var n = t && t.cache ? t.cache : ts, r = t && t.serializer ? t.serializer : es, i = t && t.strategy ? t.strategy : Jo;
  return i(e, {
    cache: n,
    serializer: r
  });
}
function Yo(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function Ko(e, t, n, r) {
  var i = Yo(r) ? r : n(r), a = t.get(i);
  return typeof a > "u" && (a = e.call(this, r), t.set(i, a)), a;
}
function ar(e, t, n) {
  var r = Array.prototype.slice.call(arguments, 3), i = n(r), a = t.get(i);
  return typeof a > "u" && (a = e.apply(this, r), t.set(i, a)), a;
}
function or(e, t, n, r, i) {
  return n.bind(t, e, r, i);
}
function Jo(e, t) {
  var n = e.length === 1 ? Ko : ar;
  return or(e, this, n, t.cache.create(), t.serializer);
}
function Qo(e, t) {
  return or(e, this, ar, t.cache.create(), t.serializer);
}
var es = function() {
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
var ts = {
  create: function() {
    return new Yt();
  }
}, xt = {
  variadic: Qo
}, k;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(k || (k = {}));
var X;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(X || (X = {}));
var Re;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(Re || (Re = {}));
function bn(e) {
  return e.type === X.literal;
}
function ns(e) {
  return e.type === X.argument;
}
function sr(e) {
  return e.type === X.number;
}
function lr(e) {
  return e.type === X.date;
}
function ur(e) {
  return e.type === X.time;
}
function cr(e) {
  return e.type === X.select;
}
function dr(e) {
  return e.type === X.plural;
}
function rs(e) {
  return e.type === X.pound;
}
function fr(e) {
  return e.type === X.tag;
}
function hr(e) {
  return !!(e && typeof e == "object" && e.type === Re.number);
}
function kt(e) {
  return !!(e && typeof e == "object" && e.type === Re.dateTime);
}
var gr = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, is = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function as(e) {
  var t = {};
  return e.replace(is, function(n) {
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
var os = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function ss(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(os).filter(function(f) {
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
function ls(e) {
  return e.replace(/^(.*?)-/, "");
}
var _n = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, pr = /^(@+)?(\+|#+)?[rs]?$/g, us = /(\*)(0+)|(#+)(0+)|(0+)/g, mr = /^(0+)$/;
function yn(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(pr, function(n, r, i) {
    return typeof i != "string" ? (t.minimumSignificantDigits = r.length, t.maximumSignificantDigits = r.length) : i === "+" ? t.minimumSignificantDigits = r.length : r[0] === "#" ? t.maximumSignificantDigits = r.length : (t.minimumSignificantDigits = r.length, t.maximumSignificantDigits = r.length + (typeof i == "string" ? i.length : 0)), "";
  }), t;
}
function vr(e) {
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
function cs(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !mr.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function En(e) {
  var t = {}, n = vr(e);
  return n || t;
}
function ds(e) {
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
        t.style = "unit", t.unit = ls(i.options[0]);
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
        t = $($($({}, t), { notation: "scientific" }), i.options.reduce(function(u, s) {
          return $($({}, u), En(s));
        }, {}));
        continue;
      case "engineering":
        t = $($($({}, t), { notation: "engineering" }), i.options.reduce(function(u, s) {
          return $($({}, u), En(s));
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
        i.options[0].replace(us, function(u, s, c, d, f, g) {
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
    if (mr.test(i.stem)) {
      t.minimumIntegerDigits = i.stem.length;
      continue;
    }
    if (_n.test(i.stem)) {
      if (i.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      i.stem.replace(_n, function(u, s, c, d, f, g) {
        return c === "*" ? t.minimumFractionDigits = s.length : d && d[0] === "#" ? t.maximumFractionDigits = d.length : f && g ? (t.minimumFractionDigits = f.length, t.maximumFractionDigits = f.length + g.length) : (t.minimumFractionDigits = s.length, t.maximumFractionDigits = s.length), "";
      });
      var a = i.options[0];
      a === "w" ? t = $($({}, t), { trailingZeroDisplay: "stripIfInteger" }) : a && (t = $($({}, t), yn(a)));
      continue;
    }
    if (pr.test(i.stem)) {
      t = $($({}, t), yn(i.stem));
      continue;
    }
    var o = vr(i.stem);
    o && (t = $($({}, t), o));
    var l = cs(i.stem);
    l && (t = $($({}, t), l));
  }
  return t;
}
var We = {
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
function fs(e, t) {
  for (var n = "", r = 0; r < e.length; r++) {
    var i = e.charAt(r);
    if (i === "j") {
      for (var a = 0; r + 1 < e.length && e.charAt(r + 1) === i; )
        a++, r++;
      var o = 1 + (a & 1), l = a < 2 ? 1 : 3 + (a >> 1), u = "a", s = hs(t);
      for ((s == "H" || s == "k") && (l = 0); l-- > 0; )
        n += u;
      for (; o-- > 0; )
        n = s + n;
    } else i === "J" ? n += "H" : n += i;
  }
  return n;
}
function hs(e) {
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
  var i = We[r || ""] || We[n || ""] || We["".concat(n, "-001")] || We["001"];
  return i[0];
}
var Tt, gs = new RegExp("^".concat(gr.source, "*")), ps = new RegExp("".concat(gr.source, "*$"));
function M(e, t) {
  return { start: e, end: t };
}
var ms = !!String.prototype.startsWith && "_a".startsWith("a", 1), vs = !!String.fromCodePoint, bs = !!Object.fromEntries, _s = !!String.prototype.codePointAt, ys = !!String.prototype.trimStart, Es = !!String.prototype.trimEnd, ws = !!Number.isSafeInteger, xs = ws ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Mt = !0;
try {
  var Ts = _r("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Mt = ((Tt = Ts.exec("a")) === null || Tt === void 0 ? void 0 : Tt[0]) === "a";
} catch {
  Mt = !1;
}
var wn = ms ? (
  // Native
  function(t, n, r) {
    return t.startsWith(n, r);
  }
) : (
  // For IE11
  function(t, n, r) {
    return t.slice(r, r + n.length) === n;
  }
), Ft = vs ? String.fromCodePoint : (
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
), xn = (
  // native
  bs ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, r = 0, i = t; r < i.length; r++) {
        var a = i[r], o = a[0], l = a[1];
        n[o] = l;
      }
      return n;
    }
  )
), br = _s ? (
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
), Ns = ys ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(gs, "");
  }
), As = Es ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(ps, "");
  }
);
function _r(e, t) {
  return new RegExp(e, t);
}
var Ut;
if (Mt) {
  var Tn = _r("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Ut = function(t, n) {
    var r;
    Tn.lastIndex = n;
    var i = Tn.exec(t);
    return (r = i[1]) !== null && r !== void 0 ? r : "";
  };
} else
  Ut = function(t, n) {
    for (var r = []; ; ) {
      var i = br(t, n);
      if (i === void 0 || yr(i) || Os(i))
        break;
      r.push(i), n += i >= 65536 ? 2 : 1;
    }
    return Ft.apply(void 0, r);
  };
var Cs = (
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
              location: M(l, this.clonePosition())
            });
          } else if (a === 60 && !this.ignoreTag && this.peek() === 47) {
            if (r)
              break;
            return this.error(k.UNMATCHED_CLOSING_TAG, M(this.clonePosition(), this.clonePosition()));
          } else if (a === 60 && !this.ignoreTag && Gt(this.peek() || 0)) {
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
            location: M(r, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var a = this.parseMessage(t + 1, n, !0);
        if (a.err)
          return a;
        var o = a.val, l = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Gt(this.char()))
            return this.error(k.INVALID_TAG, M(l, this.clonePosition()));
          var u = this.clonePosition(), s = this.parseTagName();
          return i !== s ? this.error(k.UNMATCHED_CLOSING_TAG, M(u, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: X.tag,
              value: i,
              children: o,
              location: M(r, this.clonePosition())
            },
            err: null
          } : this.error(k.INVALID_TAG, M(l, this.clonePosition())));
        } else
          return this.error(k.UNCLOSED_TAG, M(r, this.clonePosition()));
      } else
        return this.error(k.INVALID_TAG, M(r, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && Ss(this.char()); )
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
      var u = M(r, this.clonePosition());
      return {
        val: { type: X.literal, value: i, location: u },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !Ls(this.peek() || 0)) ? (this.bump(), "<") : null;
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
      return Ft.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var r = this.char();
      return r === 60 || r === 123 || r === 35 && (n === "plural" || n === "selectordinal") || r === 125 && t > 0 ? null : (this.bump(), Ft(r));
    }, e.prototype.parseArgument = function(t, n) {
      var r = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(k.EXPECT_ARGUMENT_CLOSING_BRACE, M(r, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(k.EMPTY_ARGUMENT, M(r, this.clonePosition()));
      var i = this.parseIdentifierIfPossible().value;
      if (!i)
        return this.error(k.MALFORMED_ARGUMENT, M(r, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(k.EXPECT_ARGUMENT_CLOSING_BRACE, M(r, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: X.argument,
              // value does not include the opening and closing braces.
              value: i,
              location: M(r, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(k.EXPECT_ARGUMENT_CLOSING_BRACE, M(r, this.clonePosition())) : this.parseArgumentOptions(t, n, i, r);
        default:
          return this.error(k.MALFORMED_ARGUMENT, M(r, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), r = Ut(this.message, n), i = n + r.length;
      this.bumpTo(i);
      var a = this.clonePosition(), o = M(t, a);
      return { value: r, location: o };
    }, e.prototype.parseArgumentOptions = function(t, n, r, i) {
      var a, o = this.clonePosition(), l = this.parseIdentifierIfPossible().value, u = this.clonePosition();
      switch (l) {
        case "":
          return this.error(k.EXPECT_ARGUMENT_TYPE, M(o, u));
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
            var f = As(d.val);
            if (f.length === 0)
              return this.error(k.EXPECT_ARGUMENT_STYLE, M(this.clonePosition(), this.clonePosition()));
            var g = M(c, this.clonePosition());
            s = { style: f, styleLocation: g };
          }
          var w = this.tryParseArgumentClose(i);
          if (w.err)
            return w;
          var m = M(i, this.clonePosition());
          if (s && wn(s == null ? void 0 : s.style, "::", 0)) {
            var x = Ns(s.style.slice(2));
            if (l === "number") {
              var d = this.parseNumberSkeletonFromString(x, s.styleLocation);
              return d.err ? d : {
                val: { type: X.number, value: r, location: m, style: d.val },
                err: null
              };
            } else {
              if (x.length === 0)
                return this.error(k.EXPECT_DATE_TIME_SKELETON, m);
              var p = x;
              this.locale && (p = fs(x, this.locale));
              var f = {
                type: Re.dateTime,
                pattern: p,
                location: s.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? as(p) : {}
              }, E = l === "date" ? X.date : X.time;
              return {
                val: { type: E, value: r, location: m, style: f },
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
            return this.error(k.EXPECT_SELECT_ARGUMENT_OPTIONS, M(h, $({}, h)));
          this.bumpSpace();
          var y = this.parseIdentifierIfPossible(), T = 0;
          if (l !== "select" && y.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(k.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, M(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var d = this.tryParseDecimalInteger(k.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, k.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (d.err)
              return d;
            this.bumpSpace(), y = this.parseIdentifierIfPossible(), T = d.val;
          }
          var _ = this.tryParsePluralOrSelectOptions(t, l, n, y);
          if (_.err)
            return _;
          var w = this.tryParseArgumentClose(i);
          if (w.err)
            return w;
          var A = M(i, this.clonePosition());
          return l === "select" ? {
            val: {
              type: X.select,
              value: r,
              options: xn(_.val),
              location: A
            },
            err: null
          } : {
            val: {
              type: X.plural,
              value: r,
              options: xn(_.val),
              offset: T,
              pluralType: l === "plural" ? "cardinal" : "ordinal",
              location: A
            },
            err: null
          };
        }
        default:
          return this.error(k.INVALID_ARGUMENT_TYPE, M(o, u));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(k.EXPECT_ARGUMENT_CLOSING_BRACE, M(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var r = this.char();
        switch (r) {
          case 39: {
            this.bump();
            var i = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(k.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, M(i, this.clonePosition()));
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
        r = ss(t);
      } catch {
        return this.error(k.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: Re.number,
          tokens: r,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? ds(r) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, r, i) {
      for (var a, o = !1, l = [], u = /* @__PURE__ */ new Set(), s = i.value, c = i.location; ; ) {
        if (s.length === 0) {
          var d = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var f = this.tryParseDecimalInteger(k.EXPECT_PLURAL_ARGUMENT_SELECTOR, k.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (f.err)
              return f;
            c = M(d, this.clonePosition()), s = this.message.slice(d.offset, this.offset());
          } else
            break;
        }
        if (u.has(s))
          return this.error(n === "select" ? k.DUPLICATE_SELECT_ARGUMENT_SELECTOR : k.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        s === "other" && (o = !0), this.bumpSpace();
        var g = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? k.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : k.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, M(this.clonePosition(), this.clonePosition()));
        var w = this.parseMessage(t + 1, n, r);
        if (w.err)
          return w;
        var m = this.tryParseArgumentClose(g);
        if (m.err)
          return m;
        l.push([
          s,
          {
            value: w.val,
            location: M(g, this.clonePosition())
          }
        ]), u.add(s), this.bumpSpace(), a = this.parseIdentifierIfPossible(), s = a.value, c = a.location;
      }
      return l.length === 0 ? this.error(n === "select" ? k.EXPECT_SELECT_ARGUMENT_SELECTOR : k.EXPECT_PLURAL_ARGUMENT_SELECTOR, M(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !o ? this.error(k.MISSING_OTHER_CLAUSE, M(this.clonePosition(), this.clonePosition())) : { val: l, err: null };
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
      var u = M(i, this.clonePosition());
      return a ? (o *= r, xs(o) ? { val: o, err: null } : this.error(n, u)) : this.error(t, u);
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
      var n = br(this.message, t);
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
      for (; !this.isEOF() && yr(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), r = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return r ?? null;
    }, e;
  }()
);
function Gt(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function Ls(e) {
  return Gt(e) || e === 47;
}
function Ss(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function yr(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function Os(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function $t(e) {
  e.forEach(function(t) {
    if (delete t.location, cr(t) || dr(t))
      for (var n in t.options)
        delete t.options[n].location, $t(t.options[n].value);
    else sr(t) && hr(t.style) || (lr(t) || ur(t)) && kt(t.style) ? delete t.style.location : fr(t) && $t(t.children);
  });
}
function Bs(e, t) {
  t === void 0 && (t = {}), t = $({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new Cs(e, t).parse();
  if (n.err) {
    var r = SyntaxError(k[n.err.kind]);
    throw r.location = n.err.location, r.originalMessage = n.err.message, r;
  }
  return t != null && t.captureLocation || $t(n.val), n.val;
}
var De;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(De || (De = {}));
var dt = (
  /** @class */
  function(e) {
    ct(t, e);
    function t(n, r, i) {
      var a = e.call(this, n) || this;
      return a.code = r, a.originalMessage = i, a;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  }(Error)
), Nn = (
  /** @class */
  function(e) {
    ct(t, e);
    function t(n, r, i, a) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(r, '". Options are "').concat(Object.keys(i).join('", "'), '"'), De.INVALID_VALUE, a) || this;
    }
    return t;
  }(dt)
), Ps = (
  /** @class */
  function(e) {
    ct(t, e);
    function t(n, r, i) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(r), De.INVALID_VALUE, i) || this;
    }
    return t;
  }(dt)
), Is = (
  /** @class */
  function(e) {
    ct(t, e);
    function t(n, r) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(r, '"'), De.MISSING_VALUE, r) || this;
    }
    return t;
  }(dt)
), ae;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(ae || (ae = {}));
function Hs(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var r = t[t.length - 1];
    return !r || r.type !== ae.literal || n.type !== ae.literal ? t.push(n) : r.value += n.value, t;
  }, []);
}
function Rs(e) {
  return typeof e == "function";
}
function Je(e, t, n, r, i, a, o) {
  if (e.length === 1 && bn(e[0]))
    return [
      {
        type: ae.literal,
        value: e[0].value
      }
    ];
  for (var l = [], u = 0, s = e; u < s.length; u++) {
    var c = s[u];
    if (bn(c)) {
      l.push({
        type: ae.literal,
        value: c.value
      });
      continue;
    }
    if (rs(c)) {
      typeof a == "number" && l.push({
        type: ae.literal,
        value: n.getNumberFormat(t).format(a)
      });
      continue;
    }
    var d = c.value;
    if (!(i && d in i))
      throw new Is(d, o);
    var f = i[d];
    if (ns(c)) {
      (!f || typeof f == "string" || typeof f == "number") && (f = typeof f == "string" || typeof f == "number" ? String(f) : ""), l.push({
        type: typeof f == "string" ? ae.literal : ae.object,
        value: f
      });
      continue;
    }
    if (lr(c)) {
      var g = typeof c.style == "string" ? r.date[c.style] : kt(c.style) ? c.style.parsedOptions : void 0;
      l.push({
        type: ae.literal,
        value: n.getDateTimeFormat(t, g).format(f)
      });
      continue;
    }
    if (ur(c)) {
      var g = typeof c.style == "string" ? r.time[c.style] : kt(c.style) ? c.style.parsedOptions : r.time.medium;
      l.push({
        type: ae.literal,
        value: n.getDateTimeFormat(t, g).format(f)
      });
      continue;
    }
    if (sr(c)) {
      var g = typeof c.style == "string" ? r.number[c.style] : hr(c.style) ? c.style.parsedOptions : void 0;
      g && g.scale && (f = f * (g.scale || 1)), l.push({
        type: ae.literal,
        value: n.getNumberFormat(t, g).format(f)
      });
      continue;
    }
    if (fr(c)) {
      var w = c.children, m = c.value, x = i[m];
      if (!Rs(x))
        throw new Ps(m, "function", o);
      var p = Je(w, t, n, r, i, a), E = x(p.map(function(T) {
        return T.value;
      }));
      Array.isArray(E) || (E = [E]), l.push.apply(l, E.map(function(T) {
        return {
          type: typeof T == "string" ? ae.literal : ae.object,
          value: T
        };
      }));
    }
    if (cr(c)) {
      var h = c.options[f] || c.options.other;
      if (!h)
        throw new Nn(c.value, f, Object.keys(c.options), o);
      l.push.apply(l, Je(h.value, t, n, r, i));
      continue;
    }
    if (dr(c)) {
      var h = c.options["=".concat(f)];
      if (!h) {
        if (!Intl.PluralRules)
          throw new dt(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, De.MISSING_INTL_API, o);
        var y = n.getPluralRules(t, { type: c.pluralType }).select(f - (c.offset || 0));
        h = c.options[y] || c.options.other;
      }
      if (!h)
        throw new Nn(c.value, f, Object.keys(c.options), o);
      l.push.apply(l, Je(h.value, t, n, r, i, f - (c.offset || 0)));
      continue;
    }
  }
  return Hs(l);
}
function Ds(e, t) {
  return t ? $($($({}, e || {}), t || {}), Object.keys(e).reduce(function(n, r) {
    return n[r] = $($({}, e[r]), t[r] || {}), n;
  }, {})) : e;
}
function ks(e, t) {
  return t ? Object.keys(e).reduce(function(n, r) {
    return n[r] = Ds(e[r], t[r]), n;
  }, $({}, e)) : e;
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
function Ms(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: wt(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.NumberFormat).bind.apply(t, Et([void 0], n, !1)))();
    }, {
      cache: Nt(e.number),
      strategy: xt.variadic
    }),
    getDateTimeFormat: wt(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, Et([void 0], n, !1)))();
    }, {
      cache: Nt(e.dateTime),
      strategy: xt.variadic
    }),
    getPluralRules: wt(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.PluralRules).bind.apply(t, Et([void 0], n, !1)))();
    }, {
      cache: Nt(e.pluralRules),
      strategy: xt.variadic
    })
  };
}
var Fs = (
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
          return !d.length || f.type !== ae.literal || typeof d[d.length - 1] != "string" ? d.push(f.value) : d[d.length - 1] += f.value, d;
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
        var l = Zo(o, ["formatters"]);
        this.ast = e.__parse(t, $($({}, l), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = ks(e.formats, r), this.formatters = i && i.formatters || Ms(this.formatterCache);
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
    }, e.__parse = Bs, e.formats = {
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
), Us = Fs;
const Gs = () => {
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
    return new Us(i, u, void 0, {
      ignoreTag: l
    }).format(o);
  } });
}, $s = () => (e, t) => (t.setFinalFormatter(Gs()), e), Vs = { max_length: "Invalid character length, please insert {limit} characters or less!", min_length: "Invalid character length, please insert minimum {limit} characters or more!", required: "Required!", email: "Please provide a valid e-mail address!", url: "Please provide a valid URL!", max_value: "Please provide a value less than or equal to {limit}!", min_value: "Please provide a value more than or equal to {limit}!", array_min_length: "Please select at least {limit} items!", positive_integer: "Please provide a positive integer!" }, js = "Set your own", zs = "Copy", qs = "Copied", Ws = "Copy failed", Xs = "Select a color", Zs = "Color picker", Ys = "Color picker for {label}", Ks = "Open color picker. Current color: {color}", Js = "Open color picker. No color selected", Qs = "Clear color selection", el = {
  rules: Vs,
  set_your_own: js,
  copy: zs,
  copied: qs,
  copy_failed: Ws,
  select_a_color: Xs,
  color_picker: Zs,
  color_picker_for: Ys,
  color_picker_open: Ks,
  color_picker_open_empty: Js,
  clear_color: Qs
}, tl = ["en"], nl = [...tl, "en-US"], rl = {
  en: el
}, Er = pa().use(ma()).use(Yi()).use($s()), il = window.location.hostname.startsWith("deploy-preview");
il && Er.use(ga({ prefix: "https://cdn.tolg.ee/663da029e1beb0ea0704ea269e843a5a" }));
const ce = Er.init({
  availableLanguages: [...nl],
  language: "en",
  staticData: rl
}), al = (e) => e == null ? !0 : Number(e) >= 0 && new je(Number(e)).modulo(0.01).toNumber() === 0, ol = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : ce.t("rules.positive_integer"), sl = (e = 240) => (t) => (t || "").length <= e || ce.t("rules.max_length", { limit: e }), ll = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || ce.t("rules.min_length", { limit: e }), ul = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || ce.t("rules.max_value", { limit: e }), cl = (e = 0, t) => (n) => Number(n) >= e || t || ce.t("rules.min_value", { limit: e }), dl = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || ce.t("rules.url");
  }
  return !e || ce.t("rules.required");
}, fl = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, hl = (e) => !!e || ce.t("rules.required"), gl = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || ce.t("rules.email"), pl = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, ml = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || ce.t("form_hint_password_complexity"), vl = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((r, i) => r === t && i !== n);
}, bl = (e) => (t) => (t == null ? void 0 : t.length) >= e || ce.t("rules.array_min_length", { limit: e }), wr = Z({
  data() {
    return {
      rules: {
        arrayMinLength: bl,
        domain: fl,
        email: gl,
        emailName: pl,
        maxlength: sl,
        maxTwoDecimal: al,
        maxValue: ul,
        minlength: ll,
        minValue: cl,
        password: ml,
        positiveInteger: ol,
        required: hl,
        unique: vl,
        url: dl
      }
    };
  }
}), _l = Z({
  name: "GsInput",
  mixins: [wr],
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
function yl(e, t, n, r, i, a) {
  return L(), K(Pn, we({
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
  }), it({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: F(() => [
        le(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const xr = /* @__PURE__ */ ne(_l, [["render", yl], ["__scopeId", "data-v-7750213e"]]), El = /* @__PURE__ */ Z({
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
    const n = e, r = t, i = ee(!1), a = ee(null), o = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), l = I(() => {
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
    return (c, d) => (L(), K(Bn, {
      "model-value": i.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": u
    }, {
      activator: F(({ props: f }) => [
        j(Pn, we({ ...c.$attrs, ...f }, {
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
      default: F(() => [
        j(Wn, {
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
}), wl = { class: "gs-action-button__label" }, xl = { class: "gs-action-button__item-content" }, Tl = { class: "gs-action-button__item-text" }, Nl = { class: "gs-action-button__item-title" }, Al = { class: "gs-action-button__item-description" }, Cl = /* @__PURE__ */ Z({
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
    const n = e, r = t, i = (o = Sn()) == null ? void 0 : o.appContext.config.globalProperties.$router;
    function a(l, u) {
      l.to && i && i.push(l.to), r("select", l, u);
    }
    return (l, u) => (L(), K(Y(On), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: F(({ props: s }) => [
        j(Y(Yr), we(s, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: F(() => [
            j(Y(Oe), { size: "20" }, {
              default: F(() => [...u[0] || (u[0] = [
                Ee("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: F(() => [
            j(Y(Oe), { size: "20" }, {
              default: F(() => [...u[1] || (u[1] = [
                Ee("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: F(() => [
            D("span", wl, z(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: F(() => [
        j(Y(Xr), {
          class: "gs-action-button__menu",
          style: pe(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: F(() => [
            (L(!0), H(he, null, me(n.items, (s, c) => (L(), K(Y(Zr), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => a(s, c)
            }, {
              default: F(() => [
                D("div", xl, [
                  j(Y(Oe), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: F(() => [
                      Ee(z(s.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  D("div", Tl, [
                    D("span", Nl, z(s.title), 1),
                    D("span", Al, z(s.text), 1)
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
}), Ll = /* @__PURE__ */ ne(Cl, [["__scopeId", "data-v-b5e0b226"]]), Sl = ["aria-disabled", "aria-label"], Ol = /* @__PURE__ */ Z({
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
    return (o, l) => (L(), H("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: re(i.value),
      style: pe({
        padding: e.padding,
        width: e.width,
        height: e.height
      }),
      role: "button",
      onClick: a
    }, [
      le(o.$slots, "default", {}, void 0, !0)
    ], 14, Sl));
  }
}), Vt = /* @__PURE__ */ ne(Ol, [["__scopeId", "data-v-cc98c1b9"]]), Bl = { class: "gs-tooltip" }, Pl = { class: "gs-tooltip__popup" }, Il = /* @__PURE__ */ Z({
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
    return (i, a) => (L(), H("div", Bl, [
      j(ii, {
        class: re([n.value]),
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
        activator: F(({ props: o }) => [
          i.$slots.activator ? le(i.$slots, "activator", { props: o }, void 0, !0, 0) : (L(), H("div", we({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, o), [
            j(Xt, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: F(() => [
          D("div", Pl, z(t.text), 1)
        ]),
        _: 3
      }, 8, ["class", "location"])
    ]));
  }
}), Tr = /* @__PURE__ */ ne(Il, [["__scopeId", "data-v-f2322950"]]), Hl = { class: "gs-preset-input" }, Rl = {
  class: "gs-preset-input__cards",
  role: "radiogroup"
}, Dl = { class: "gs-preset-input__card-content" }, kl = { class: "gs-preset-input__card-label" }, Ml = { class: "gs-preset-input__card-value" }, Fl = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, Ul = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, Gl = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, $l = /* @__PURE__ */ Z({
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
    const { t: n } = ot(), r = e, i = I(() => r.presets.findIndex((c) => c.value === r.modelValue)), a = ee(!1);
    Wt(() => {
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
    return (c, d) => (L(), H("div", Hl, [
      D("div", Rl, [
        (L(!0), H(he, null, me(r.presets, (f, g) => (L(), K(Vt, {
          key: f.value,
          "aria-label": f.label,
          selected: i.value === g && !a.value,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (w) => u(g)
        }, {
          default: F(() => [
            D("div", Dl, [
              D("div", kl, [
                Ee(z(f.label) + " ", 1),
                f.info ? (L(), K(Tr, {
                  key: 0,
                  text: f.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : Q("", !0)
              ]),
              D("div", Ml, z(r.prefix || "") + z(f.value) + z(r.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-label", "selected", "onClick"]))), 128)),
        j(Vt, {
          "aria-label": c.$t("set_your_own"),
          selected: a.value,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          onClick: s
        }, {
          default: F(() => [
            D("div", Fl, [
              D("div", Ul, z(Y(n)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-label", "selected"])
      ]),
      a.value ? (L(), H("div", Gl, [
        j(xr, {
          "hide-details": r.inputHideDetails ?? !1,
          label: r.inputLabel || "",
          "model-value": r.modelValue,
          placeholder: r.inputPlaceholder,
          rules: r.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": l
        }, it({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: F(() => [
              D("strong", null, z(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : Q("", !0)
    ]));
  }
}), Vl = /* @__PURE__ */ ne($l, [["__scopeId", "data-v-4fa71879"]]), jl = {
  key: 0,
  class: "simple-table__loading"
}, zl = { class: "simple-table__header" }, ql = ["aria-hidden"], Wl = {
  key: 2,
  class: "simple-table__empty"
}, Xl = /* @__PURE__ */ Z({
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
    return (o, l) => (L(), H("div", {
      class: re(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: pe(i.value)
    }, [
      e.loading ? (L(), H("div", jl, [
        (L(!0), H(he, null, me(e.skeletonRowCount, (u) => (L(), K(ai, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (L(), H(he, { key: 1 }, [
        D("div", zl, [
          (L(!0), H(he, null, me(e.columns, (u) => (L(), H("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, z(u.label), 9, ql))), 128))
        ]),
        (L(!0), H(he, null, me(e.items, (u) => (L(), K(zt(e.rowsClickable ? "button" : "div"), we({
          key: u.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (s) => a(u)
        }), {
          default: F(() => [
            le(o.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (L(), H("div", Wl, [
        le(o.$slots, "empty")
      ]))
    ], 6));
  }
}), Zl = {
  key: 1,
  class: "gs-layout-card__description"
}, Yl = {
  key: 0,
  class: "gs-layout-card__actions"
}, Kl = {
  key: 1,
  class: "gs-layout-card__body"
}, Jl = {
  key: 2,
  class: "gs-layout-card__footer"
}, Ql = /* @__PURE__ */ Z({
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
    const t = e, n = Dr(), r = kr(), i = I(() => [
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
    return (o, l) => (L(), H("section", we({ class: i.value }, a.value), [
      e.title || e.description || o.$slots.header || o.$slots.actions ? (L(), H("header", {
        key: 0,
        class: re([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": o.$slots.actions }
        ])
      }, [
        le(o.$slots, "header", {}, () => [
          D("div", {
            class: re([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (L(), K(zt(e.titleTag), {
              key: 0,
              class: re(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: F(() => [
                Ee(z(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : Q("", !0),
            e.description ? (L(), H("p", Zl, z(e.description), 1)) : Q("", !0)
          ], 2)
        ], !0),
        o.$slots.actions ? (L(), H("div", Yl, [
          le(o.$slots, "actions", {}, void 0, !0)
        ])) : Q("", !0)
      ], 2)) : Q("", !0),
      o.$slots.default ? (L(), H("div", Kl, [
        le(o.$slots, "default", {}, void 0, !0)
      ])) : Q("", !0),
      o.$slots.footer ? (L(), H("div", Jl, [
        le(o.$slots, "footer", {}, void 0, !0)
      ])) : Q("", !0)
    ], 16));
  }
}), eu = /* @__PURE__ */ ne(Ql, [["__scopeId", "data-v-184a34e0"]]);
function An(e) {
  let t;
  return e !== null && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || t === null);
}
function tu(e, t) {
  const n = {};
  for (const r of t)
    Object.prototype.hasOwnProperty.call(e, r) && (n[r] = e[r]);
  return n;
}
function Nr() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = arguments.length > 2 ? arguments[2] : void 0;
  const r = {};
  for (const i in e)
    r[i] = e[i];
  for (const i in t) {
    const a = e[i], o = t[i];
    if (An(a) && An(o)) {
      r[i] = Nr(a, o, n);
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
function $e() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  if ($e.cache.has(e)) return $e.cache.get(e);
  const t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
  return $e.cache.set(e, t), t;
}
$e.cache = /* @__PURE__ */ new Map();
function nu(e) {
  Mr(`Vuetify: ${e}`);
}
function Ar(e, t) {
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
function Cr(e, t) {
  const n = Sn();
  if (!n)
    throw new Error(`[Vuetify] ${e} must be called from inside a setup function`);
  return n;
}
function ru(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Cr("injectSelf");
  const {
    provides: n
  } = t;
  if (n && e in n)
    return n[e];
}
const jt = Symbol.for("vuetify:defaults");
function Lr() {
  const e = qt(jt);
  if (!e) throw new Error("[Vuetify] Could not find defaults instance");
  return e;
}
function iu(e, t) {
  return e.props && (typeof e.props[t] < "u" || typeof e.props[$e(t)] < "u");
}
function au() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Lr();
  const r = Cr("useDefaults");
  if (t = t ?? r.type.name ?? r.type.__name, !t)
    throw new Error("[Vuetify] Could not determine component name");
  const i = I(() => {
    var u;
    return (u = n.value) == null ? void 0 : u[e._as ?? t];
  }), a = new Proxy(e, {
    get(u, s) {
      var g, w, m, x;
      const c = Reflect.get(u, s);
      if (s === "class" || s === "style")
        return [(g = i.value) == null ? void 0 : g[s], c].filter((p) => p != null);
      if (iu(r.vnode, s)) return c;
      const d = (w = i.value) == null ? void 0 : w[s];
      if (d !== void 0) return d;
      const f = (x = (m = n.value) == null ? void 0 : m.global) == null ? void 0 : x[s];
      return f !== void 0 ? f : c;
    }
  }), o = Fr();
  Ur(() => {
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
    const u = ru(jt, r);
    Gr(jt, I(() => o.value ? Nr((u == null ? void 0 : u.value) ?? {}, o.value) : u == null ? void 0 : u.value));
  }
  return {
    props: a,
    provideSubDefaults: l
  };
}
function ft(e) {
  if (e._setup = e._setup ?? e.setup, !e.name)
    return nu("The component is missing an explicit name, unable to generate default prop value"), e;
  if (e._setup) {
    e.props = Ar(e.props ?? {}, e.name)();
    const t = Object.keys(e.props).filter((n) => n !== "class" && n !== "style");
    e.filterProps = function(r) {
      return tu(r, t);
    }, e.props._as = String, e.setup = function(r, i) {
      const a = Lr();
      if (!a.value) return e._setup(r, i);
      const {
        props: o,
        provideSubDefaults: l
      } = au(r, r._as ?? e.name, a), u = e._setup(o, i);
      return l(), u;
    };
  }
  return e;
}
function ou() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
  return (t) => (e ? ft : Z)(t);
}
const su = [String, Function, Object, Array], ht = Ar({
  icon: {
    type: su
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: !0
  }
}, "icon");
ou()({
  name: "VComponentIcon",
  props: ht(),
  setup(e, t) {
    let {
      slots: n
    } = t;
    return () => {
      const r = e.icon;
      return j(e.tag, null, {
        default: () => {
          var i;
          return [e.icon ? j(r, null, null) : (i = n.default) == null ? void 0 : i.call(n)];
        }
      });
    };
  }
});
ft({
  name: "VSvgIcon",
  inheritAttrs: !1,
  props: ht(),
  setup(e, t) {
    let {
      attrs: n
    } = t;
    return () => j(e.tag, we(n, {
      style: null
    }), {
      default: () => [D("svg", {
        class: "v-icon__svg",
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        role: "img",
        "aria-hidden": "true"
      }, [Array.isArray(e.icon) ? e.icon.map((r) => Array.isArray(r) ? D("path", {
        d: r[0],
        "fill-opacity": r[1]
      }, null) : D("path", {
        d: r
      }, null)) : D("path", {
        d: e.icon
      }, null)])]
    });
  }
});
ft({
  name: "VLigatureIcon",
  props: ht(),
  setup(e) {
    return () => j(e.tag, null, {
      default: () => [e.icon]
    });
  }
});
const lu = ft({
  name: "VClassIcon",
  props: ht(),
  setup(e) {
    return () => j(e.tag, {
      class: re(e.icon)
    }, null);
  }
}), uu = {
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
}, cu = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: (e) => $r(lu, {
    ...e,
    class: "mdi"
  })
}, du = {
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
}, fu = oi({
  icons: {
    defaultSet: "mdi",
    aliases: uu,
    sets: {
      mdi: cu
    }
  },
  theme: {
    defaultTheme: "greenspark",
    themes: {
      greenspark: du
    }
  }
});
function hu(e) {
  e.use(va, { tolgee: ce }).use(fu);
}
const gu = {
  GsButton: vi,
  GsAlertBar: gi,
  GsFilter: $a,
  GsCopyButton: qn,
  GsCodeBlock: Ca,
  GsColorPicker: Ba,
  GsTabs: Wa,
  GsTag: Ya,
  GsSelect: Ja,
  GsDivider: eo,
  GsInput: xr,
  GsDateInput: El,
  RulesMixin: wr,
  GsActionButton: Ll,
  GsActionCard: Vt,
  GsTooltip: Tr,
  GsPresetInput: Vl,
  GsSimpleTable: Xl,
  GsLayoutCard: eu
}, Ou = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  install(e) {
    hu(e);
    for (const [t, n] of Object.entries(gu))
      e.component(t, n);
  }
};
export {
  Ll as GsActionButton,
  Vt as GsActionCard,
  gi as GsAlertBar,
  vi as GsButton,
  Ca as GsCodeBlock,
  Ba as GsColorPicker,
  qn as GsCopyButton,
  El as GsDateInput,
  eo as GsDivider,
  $a as GsFilter,
  xr as GsInput,
  eu as GsLayoutCard,
  Vl as GsPresetInput,
  Ja as GsSelect,
  Xl as GsSimpleTable,
  Wa as GsTabs,
  Ya as GsTag,
  Tr as GsTooltip,
  wr as RulesMixin,
  Ou as default
};
