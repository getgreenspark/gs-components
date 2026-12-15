import { defineComponent as Y, computed as A, openBlock as h, createElementBlock as b, normalizeClass as J, createElementVNode as S, createVNode as q, unref as I, createCommentVNode as z, withDirectives as Bt, createBlock as K, resolveDynamicComponent as Ie, normalizeStyle as de, withCtx as M, createTextVNode as ae, toDisplayString as O, renderSlot as j, ref as Z, onBeforeUnmount as qe, Fragment as oe, renderList as fe, mergeProps as re, withKeys as Ee, withModifiers as we, createSlots as ze, watch as ke, nextTick as Ve, h as Gt, Comment as xt, Text as Ot, useId as Ft, useAttrs as Qe, onMounted as et, normalizeProps as qt, guardReactiveProps as zt, getCurrentInstance as Rt, useSlots as Ut } from "vue";
import { VIcon as me, VProgressCircular as Zt, VMenu as tt, VCard as Wt, VCardText as Ht, VColorPicker as Kt, VTextField as Yt, VInput as jt, VDialog as Xt, VList as Jt, VListItem as Qt, VBtn as en } from "vuetify/components";
import { Ripple as tn } from "vuetify/directives";
import { VBtn as Le } from "vuetify/components/VBtn";
import { VDatePickerMonths as nn, VDatePickerYears as sn, VDatePickerMonth as on } from "vuetify/components/VDatePicker";
import { VSpacer as an } from "vuetify/components/VGrid";
import { VSheet as ln } from "vuetify/components/VSheet";
import { VIcon as nt } from "vuetify/components/VIcon";
import { VMenu as ut } from "vuetify/components/VMenu";
import { VSelect as rn } from "vuetify/components/VSelect";
import { VTextField as ct } from "vuetify/components/VTextField";
import { VTooltip as un } from "vuetify/components/VTooltip";
import { VSkeletonLoader as cn } from "vuetify/components/VSkeletonLoader";
const dn = { class: "d-flex" }, fn = { class: "gs-alert-bar__content" }, mn = { class: "gs-alert-bar__icon" }, pn = { class: "d-flex flex-column" }, hn = ["innerHTML"], gn = ["innerHTML"], vn = /* @__PURE__ */ Y({
  __name: "GsAlertBar",
  props: {
    type: { default: "info" },
    title: {},
    message: {},
    fullWidth: { type: Boolean }
  },
  setup(e) {
    const t = e, n = A(() => [
      "gs-alert-bar",
      `gs-${t.type}`,
      {
        "full-width": t.fullWidth
      }
    ]);
    return (i, o) => (h(), b("div", {
      class: J(n.value),
      role: "alert"
    }, [
      S("div", dn, [
        S("div", fn, [
          S("div", mn, [
            q(I(me), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          S("div", pn, [
            e.title ? (h(), b("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, hn)) : z("", !0),
            S("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, gn)
          ])
        ])
      ])
    ], 2));
  }
}), Q = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, o] of t)
    n[i] = o;
  return n;
}, wn = /* @__PURE__ */ Q(vn, [["__scopeId", "data-v-5fb92636"]]), _n = {
  key: 1,
  class: "text"
}, bn = /* @__PURE__ */ Y({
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
    const t = e, n = A(() => t.href ? "a" : t.tag || "button"), i = A(
      () => n.value === "a" ? !1 : { class: "ripple-effect" }
    ), o = A(() => [
      "gs-button",
      `gs-${t.type}`,
      t.size,
      {
        "full-width": t.fullWidth,
        "is-loading": t.loading,
        "with-icon": t.icon
      }
    ]), s = A(() => {
      switch (t.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (a, l) => Bt((h(), K(Ie(n.value), {
      class: J(o.value),
      disabled: t.disabled || t.loading,
      href: t.href,
      style: de({ width: e.width + "px" }),
      target: t.target,
      type: "button"
    }, {
      default: M(() => [
        t.icon && !t.loading ? (h(), K(I(me), {
          key: 0,
          class: "icon"
        }, {
          default: M(() => [
            ae(O(t.icon), 1)
          ]),
          _: 1
        })) : z("", !0),
        a.$slots.default ? (h(), b("span", _n, [
          j(a.$slots, "default", {}, void 0, !0)
        ])) : z("", !0),
        t.loading ? (h(), K(I(Zt), {
          key: 2,
          size: s.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : z("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [tn, i.value]
    ]);
  }
}), kn = /* @__PURE__ */ Q(bn, [["__scopeId", "data-v-c9c252f8"]]), yn = "Set your own", $n = "Other", Cn = "Amount", Nn = "Pick an amount", Vn = "Close", En = "Enter a number, with a point for decimals", Dn = "Copy", Sn = "Copied", Tn = "Copy failed", An = "Select a color", In = "Color picker", Pn = "Color picker for {label}", Ln = "Open color picker. Current color: {color}", Mn = "Open color picker. No color selected", Bn = "Clear color selection", Gn = {
  "rules.max_length": "Invalid character length, please insert {limit} characters or less!",
  "rules.min_length": "Invalid character length, please insert minimum {limit} characters or more!",
  "rules.required": "Required!",
  "rules.email": "Please provide a valid e-mail address!",
  "rules.url": "Please provide a valid URL!",
  "rules.max_value": "Please provide a value less than or equal to {limit}!",
  "rules.min_value": "Please provide a value more than or equal to {limit}!",
  "rules.array_min_length": "Please select at least {limit} items!",
  "rules.positive_integer": "Please provide a positive integer!",
  "rules.password": "Your password must be at least 6 letters long, contain at least one special character and a mix of upper/lower case letters.",
  set_your_own: yn,
  amount_picker_other: $n,
  amount_picker_amount: Cn,
  amount_picker_empty: Nn,
  close: Vn,
  amount_picker_unreadable: En,
  copy: Dn,
  copied: Sn,
  copy_failed: Tn,
  select_a_color: An,
  color_picker: In,
  color_picker_for: Pn,
  color_picker_open: Ln,
  color_picker_open_empty: Mn,
  clear_color: Bn
}, F = (e, t = {}) => Gn[e].replace(/\{(\w+)\}/g, (n, i) => String(t[i] ?? n)), dt = 2e3;
function ft() {
  const e = Z({}), t = /* @__PURE__ */ new Map();
  let n = !1;
  function i(s, a) {
    e.value = { ...e.value, [s]: a }, clearTimeout(t.get(s)), t.set(
      s,
      setTimeout(() => {
        e.value = Object.fromEntries(
          Object.entries(e.value).filter(([l]) => l !== s)
        ), t.delete(s);
      }, dt)
    );
  }
  async function o(s, a) {
    var l;
    try {
      if (!((l = navigator.clipboard) != null && l.writeText)) throw new Error("Clipboard API is not available");
      await navigator.clipboard.writeText(a);
    } catch (u) {
      return n ? null : (i(s, "failed"), { result: "failed", reason: u });
    }
    return n ? null : (i(s, "copied"), { result: "copied" });
  }
  return qe(() => {
    n = !0;
    for (const s of t.values()) clearTimeout(s);
  }), { results: e, copy: o };
}
const xn = ["disabled", "aria-label"], On = {
  key: 0,
  class: "gs-copy-button__label"
}, Fn = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, qn = /* @__PURE__ */ Y({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: t }) {
    const n = e, i = t, { results: o, copy: s } = ft(), a = A(() => o.value.text ?? "idle"), l = A(() => n.disabled || n.text === ""), u = A(() => !n.label), r = A(() => ({
      idle: n.label || F("copy"),
      copied: F("copied"),
      failed: F("copy_failed")
    })), c = A(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[a.value]
    );
    async function d() {
      if (l.value) return;
      const f = await s("text", n.text);
      (f == null ? void 0 : f.result) === "copied" ? i("copied") : f && i("error", f.reason);
    }
    return (f, g) => (h(), b("button", {
      type: "button",
      class: J([
        "gs-copy-button",
        n.size && `gs-copy-button--${n.size}`,
        `gs-copy-button--${a.value}`,
        { "gs-copy-button--icon-only": u.value }
      ]),
      disabled: l.value,
      "aria-label": u.value ? I(F)("copy") : void 0,
      onClick: d
    }, [
      q(I(me), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: M(() => [
          ae(O(c.value), 1)
        ]),
        _: 1
      }),
      u.value ? z("", !0) : (h(), b("span", On, [
        (h(!0), b(oe, null, fe(r.value, (E, k) => (h(), b("span", {
          key: k,
          class: J([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": k === a.value }
          ])
        }, O(E), 3))), 128))
      ])),
      S("span", Fn, O(a.value === "idle" ? "" : r.value[a.value]), 1)
    ], 10, xn));
  }
}), mt = /* @__PURE__ */ Q(qn, [["__scopeId", "data-v-ccd238d3"]]), zn = { class: "gs-code-block__header" }, Rn = {
  key: 0,
  class: "gs-code-block__title"
}, Un = { class: "gs-code-block__pre" }, Zn = /* @__PURE__ */ Y({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const t = e;
    return (n, i) => (h(), b("div", {
      class: J(["gs-code-block", `gs-code-block--${t.variant}`])
    }, [
      S("div", zn, [
        t.title ? (h(), b("span", Rn, O(t.title), 1)) : z("", !0),
        q(mt, {
          class: "gs-code-block__copy",
          text: t.code,
          label: I(F)("copy"),
          size: "small",
          onCopied: i[0] || (i[0] = (o) => n.$emit("copied")),
          onError: i[1] || (i[1] = (o) => n.$emit("error", o))
        }, null, 8, ["text", "label"])
      ]),
      S("pre", Un, [
        S("code", null, O(t.code), 1)
      ])
    ], 2));
  }
}), Wn = /* @__PURE__ */ Q(Zn, [["__scopeId", "data-v-70fc0fa0"]]), Hn = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], Kn = {
  key: 0,
  class: "gs-color-picker-label"
}, Yn = /* @__PURE__ */ Y({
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
    const n = e, i = t, o = A(() => n.placeholder ?? F("select_a_color")), s = A(
      () => {
        var d;
        return (d = n.colorModes) != null && d.length ? n.colorModes : ["hex"];
      }
    ), a = A(
      () => n.modelValue ? F("color_picker_open", { color: n.modelValue }) : F("color_picker_open_empty")
    ), l = A(
      () => n.label ? F("color_picker_for", { label: n.label }) : F("color_picker")
    ), u = Z(!1);
    function r() {
      n.disabled || (u.value = !0);
    }
    function c(d) {
      var f;
      i("update:modelValue", ""), (f = d.currentTarget.closest(".gs-color-picker")) == null || f.focus();
    }
    return (d, f) => (h(), K(I(tt), {
      modelValue: u.value,
      "onUpdate:modelValue": f[3] || (f[3] = (g) => u.value = g),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: M(({ props: g }) => [
        S("div", re({
          "aria-disabled": e.disabled || void 0,
          "aria-label": a.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, g, {
          onClick: f[1] || (f[1] = we(() => {
          }, ["stop"])),
          onKeydown: [
            Ee(we(r, ["prevent"]), ["enter"]),
            Ee(we(r, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (h(), b("label", Kn, O(e.label), 1)) : z("", !0),
          q(I(Yt), {
            "aria-label": e.label || o.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: o.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": f[0] || (f[0] = (E) => i("update:modelValue", E))
          }, ze({
            prepend: M(() => [
              S("div", {
                style: de({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: M(() => [
                q(I(me), {
                  "aria-label": I(F)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: we(c, ["stop"]),
                  onKeydown: [
                    Ee(we(c, ["prevent", "stop"]), ["enter"]),
                    Ee(we(c, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, Hn)
      ]),
      default: M(() => [
        q(I(Wt), null, {
          default: M(() => [
            q(I(Ht), { class: "pa-0" }, {
              default: M(() => [
                q(I(Kt), {
                  "aria-label": l.value,
                  "model-value": e.modelValue,
                  modes: s.value,
                  "onUpdate:modelValue": f[2] || (f[2] = (g) => i("update:modelValue", g))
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
}), jn = /* @__PURE__ */ Q(Yn, [["__scopeId", "data-v-4652a571"]]), Xn = {
  key: 0,
  class: "gs-amount-picker__header"
}, Jn = {
  key: 0,
  class: "gs-amount-picker__label"
}, Qn = ["aria-label"], ei = ["aria-pressed", "disabled", "onClick"], ti = ["aria-pressed", "aria-label", "disabled"], ni = {
  key: 1,
  class: "gs-amount-picker__result"
}, ii = {
  key: 2,
  class: "gs-amount-picker__empty"
}, si = { class: "gs-amount-picker__field" }, oi = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby", "onKeydown"], ai = {
  key: 0,
  class: "gs-amount-picker__unit"
}, li = {
  key: 1,
  class: "gs-amount-picker__aside"
}, ri = /* @__PURE__ */ Y({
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
    const n = e, i = t, o = (C) => n.presets.some((X) => X.value === C), s = Z(n.modelValue > 0 && !o(n.modelValue)), a = A(() => n.otherLabel ?? F("amount_picker_other")), l = A(() => n.emptyText ?? F("amount_picker_empty")), u = A(() => !s.value && n.modelValue > 0), r = A(() => !s.value && n.modelValue <= 0);
    function c(C) {
      return !s.value && C.value === n.modelValue;
    }
    function d(C) {
      if (n.disabled) return;
      H = !0;
      const X = c(C);
      s.value = !1, w = !1, $ = !1, V.value = !1;
      const U = X ? 0 : C.value;
      i("update:modelValue", U), U > 0 && i("select", { source: "preset", value: U });
    }
    const f = Z(null), g = Z(n.modelValue > 0 ? String(n.modelValue) : ""), E = Z(null), k = (C) => {
      const X = C === "" ? 0 : Number(C);
      return Number.isNaN(X) ? 0 : X;
    }, V = Z(!1);
    function D(C) {
      g.value = C, V.value = !1;
    }
    ke(V, (C, X) => {
      X && !C && Ve(() => {
        var U;
        return (U = E.value) == null ? void 0 : U.validate();
      });
    });
    const G = A(
      () => [
        // As a rule too, so a form's validate() and submit agree with the message the field shows.
        () => !V.value || F("amount_picker_unreadable"),
        (C) => C >= n.min || F("rules.min_value", { limit: n.min }),
        ...n.rules,
        (C) => n.max === void 0 || C <= n.max || F("rules.max_value", { limit: n.max })
      ]
    ), m = A(() => k(g.value));
    let w = !1, $ = !1, x = !1, R = !1, H = !1;
    ke(
      () => n.modelValue,
      (C) => {
        if (s.value && document.activeElement === f.value) {
          w || (x = !0);
          return;
        }
        ie(C);
      }
    );
    function ie(C) {
      w = !1, $ = !1, x = !1, V.value = !1, s.value = C > 0 && !o(C), k(g.value) !== C && D(C > 0 ? String(C) : "");
    }
    ke(
      () => n.presets.map((C) => C.value).join(","),
      () => {
        const C = n.modelValue;
        C <= 0 || $ || (s.value = !o(C));
      }
    );
    async function ue() {
      var C;
      if (!n.disabled) {
        if (H = !0, w = !1, V.value = !1, s.value) {
          $ = !1, s.value = !1, D(""), i("update:modelValue", 0), await Ve(), n.modelValue > 0 && !o(n.modelValue) && (s.value = !0, D(String(n.modelValue)));
          return;
        }
        $ = !0, s.value = !0, await Ve(), (C = f.value) == null || C.focus();
      }
    }
    function ee(C) {
      if (n.disabled) return;
      const X = C.target, U = X.value;
      g.value = U, w = !0, $ = !0, x = !1, V.value = X.validity.badInput;
      const ce = k(U);
      i("update:modelValue", L(ce) ? ce : 0);
    }
    function L(C) {
      return C >= n.min && (n.max === void 0 || C <= n.max);
    }
    async function v() {
      var U, ce;
      if (n.disabled || !w) return;
      w = !1;
      const C = n.modelValue;
      if (C <= 0) return void await ((U = E.value) == null ? void 0 : U.validate());
      k(g.value) !== C && (D(String(C)), await Ve());
      const X = await ((ce = E.value) == null ? void 0 : ce.validate());
      X != null && X.length || w || n.modelValue !== C || i("select", { source: "custom", value: C });
    }
    let _ = !1;
    function y() {
      R = document.activeElement === f.value, H = !1, _ = !1, R && window.addEventListener("pointerup", () => _ = !0, { once: !0 });
    }
    function B() {
      if (w) return void v();
      if (x) return ie(n.modelValue);
      n.modelValue > 0 && k(g.value) !== n.modelValue && D(String(n.modelValue));
    }
    const pe = Z(null);
    let We = !1;
    function It(C) {
      var ce;
      const X = C.relatedTarget;
      if (!R && X instanceof Node && ((ce = pe.value) != null && ce.contains(X))) {
        We = !0, H = !1;
        return;
      }
      if (!R) return B();
      const U = () => setTimeout(() => {
        R = !1, H || B();
      });
      if (_) return void U();
      window.addEventListener("pointerup", U, { once: !0 });
    }
    function Pt(C) {
      var U;
      if (!We) return;
      const X = C.relatedTarget;
      X instanceof Node && ((U = pe.value) != null && U.contains(X)) || (We = !1, X !== f.value && (H || B()));
    }
    function Lt() {
      R = !1;
    }
    function Mt(C) {
      document.activeElement === f.value && C.preventDefault();
    }
    return (C, X) => (h(), b("div", {
      class: J(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || C.$slots["label-aside"] ? (h(), b("div", Xn, [
        e.label ? (h(), b("span", Jn, O(e.label), 1)) : z("", !0),
        j(C.$slots, "label-aside", {}, void 0, !0)
      ])) : z("", !0),
      S("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label || I(F)("amount_picker_amount"),
        ref_key: "options",
        ref: pe,
        style: de({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onFocusout: Pt,
        onPointerdown: y,
        onPointercancel: Lt
      }, [
        (h(!0), b(oe, null, fe(e.presets, (U) => (h(), b("button", {
          key: U.value,
          type: "button",
          class: J([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": c(U) }
          ]),
          "aria-pressed": c(U),
          disabled: e.disabled,
          onClick: (ce) => d(U)
        }, [
          S("span", null, O(U.label), 1),
          j(C.$slots, "option", {
            preset: U,
            selected: c(U)
          }, void 0, !0)
        ], 10, ei))), 128)),
        S("button", {
          type: "button",
          class: J(["gs-amount-picker__option", { "gs-amount-picker__option--selected": s.value }]),
          "aria-pressed": s.value,
          "aria-label": a.value,
          disabled: e.disabled,
          onClick: ue
        }, [
          q(I(me), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          S("span", null, O(a.value), 1)
        ], 10, ti)
      ], 44, Qn),
      u.value && C.$slots.result ? (h(), b("div", ni, [
        j(C.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : r.value ? (h(), b("div", ii, [
        j(C.$slots, "empty", {}, () => [
          ae(O(l.value), 1)
        ], !0)
      ])) : s.value ? (h(), K(I(jt), {
        key: 3,
        ref_key: "field",
        ref: E,
        class: "gs-amount-picker__validator",
        "model-value": m.value,
        rules: G.value,
        "error-messages": V.value ? I(F)("amount_picker_unreadable") : void 0,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: M(({ messagesId: U, isValid: ce }) => [
          S("div", si, [
            S("input", {
              ref_key: "input",
              ref: f,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: g.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel || e.label || I(F)("amount_picker_amount"),
              "aria-invalid": ce.value === !1 ? !0 : void 0,
              "aria-describedby": ce.value === !1 ? U.value : void 0,
              onInput: ee,
              onKeydown: Ee(we(v, ["prevent"]), ["enter"]),
              onBlur: It,
              onWheel: Mt
            }, null, 40, oi),
            e.unitLabel ? (h(), b("span", ai, O(e.unitLabel), 1)) : z("", !0),
            C.$slots["field-aside"] ? (h(), b("div", li, [
              j(C.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : z("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "error-messages", "disabled"])) : z("", !0)
    ], 2));
  }
}), ui = /* @__PURE__ */ Q(ri, [["__scopeId", "data-v-63adc647"]]), ci = ["src", "alt"], di = { class: "gs-media-card__title-row" }, fi = {
  key: 0,
  class: "gs-media-card__title-action"
}, mi = {
  key: 1,
  class: "gs-media-card__media-extra"
}, pi = {
  key: 0,
  class: "gs-media-card__body"
}, hi = {
  key: 0,
  class: "gs-media-card__footer"
}, gi = /* @__PURE__ */ Y({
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
    return (t, n) => (h(), b("article", {
      class: J(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      S("div", {
        class: "gs-media-card__band",
        style: de({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (h(), b("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, ci)) : z("", !0),
        S("div", di, [
          (h(), K(Ie(e.titleTag), { class: "gs-media-card__title" }, {
            default: M(() => [
              ae(O(e.title), 1)
            ]),
            _: 1
          })),
          t.$slots["title-action"] ? (h(), b("div", fi, [
            j(t.$slots, "title-action", {}, void 0, !0)
          ])) : z("", !0)
        ]),
        t.$slots["media-extra"] ? (h(), b("div", mi, [
          j(t.$slots, "media-extra", {}, void 0, !0)
        ])) : z("", !0)
      ], 4),
      t.$slots.default || t.$slots.footer ? (h(), b("div", pi, [
        j(t.$slots, "default", {}, void 0, !0),
        t.$slots.footer ? (h(), b("div", hi, [
          j(t.$slots, "footer", {}, void 0, !0)
        ])) : z("", !0)
      ])) : z("", !0)
    ], 2));
  }
}), vi = /* @__PURE__ */ Q(gi, [["__scopeId", "data-v-a78d424a"]]);
function He(e) {
  return (e ?? []).some((t) => t.type === xt ? !1 : t.type === Ot ? typeof t.children == "string" && t.children.trim() !== "" : t.type === oe ? He(t.children) : !0);
}
const ye = (e, { slots: t }) => {
  var i;
  const n = He(e.nodes) ? e.nodes : (i = t.default) == null ? void 0 : i.call(t);
  return He(n) ? Gt("div", null, n) : null;
};
ye.props = ["nodes"];
const wi = { class: "gs-side-sheet__header" }, _i = { class: "gs-side-sheet__heading" }, bi = ["id"], ki = ["aria-label"], yi = { class: "gs-side-sheet__body" }, $i = 1e3;
let Ge = null, it = 0;
const Te = /* @__PURE__ */ new Set(), pt = (e) => e instanceof Element ? e.closest('button, a[href], [tabindex], [role="button"]') : null;
function ht(e) {
  Ge = pt(e.target), it = Date.now();
}
function gt() {
  it = Date.now();
}
function Ci(e) {
  Te.add(e), !(Te.size > 1) && (document.addEventListener("pointerdown", ht, !0), document.addEventListener("pointerup", gt, !0));
}
function Ni(e) {
  Te.delete(e), !(Te.size > 0) && (document.removeEventListener("pointerdown", ht, !0), document.removeEventListener("pointerup", gt, !0), Ge = null);
}
const Vi = /* @__PURE__ */ Y({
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
    const n = e, i = t, o = Ft(), s = Qe(), a = Z(null), l = () => ["gs-side-sheet", s.class, s.contentClass, s["content-class"]], u = (m) => m === "role" || m.startsWith("aria-"), r = () => Object.fromEntries(Object.entries(s).filter(([m]) => u(m))), c = () => {
      const m = ["class", "contentClass", "content-class"], w = Object.entries(s).filter(([$]) => !m.includes($) && !u($));
      return re(Object.fromEntries(w), { onKeydown: E });
    }, d = { contentEl: () => {
      var m;
      return (m = a.value) == null ? void 0 : m.contentEl;
    }, openers: [] };
    function f() {
      n.modelValue && i("update:modelValue", !1);
    }
    function g(m) {
      m || f();
    }
    function E(m) {
      m.key === "Escape" && (m.isComposing || m.keyCode === 229 || m.defaultPrevented) && m.stopPropagation();
    }
    function k() {
      var L;
      const m = document.activeElement, w = (Date.now() - it < $i ? Ge : null) ?? (((L = window.event) == null ? void 0 : L.type) === "click" ? pt(window.event.target) : null), $ = !!w && !!m && m !== w && m.contains(w), x = !m || m === document.body || $ ? w : m;
      if (Ge = null, !(x instanceof HTMLElement) || !x.isConnected) return [];
      const R = x.closest(".v-overlay"), H = R != null && R.classList.contains("v-menu") ? R.id : "", ue = (H ? Array.from(document.querySelectorAll("[aria-controls]")).find(
        (v) => v.getAttribute("aria-controls") === H
      ) : void 0) ?? x, ee = Array.from(Te).find((v) => {
        var _;
        return (_ = v.contentEl()) == null ? void 0 : _.contains(ue);
      });
      return [ue, ...(ee == null ? void 0 : ee.openers) ?? []];
    }
    function V(m) {
      if (typeof m.checkVisibility == "function" && !m.checkVisibility()) return !1;
      for (let w = m; w; w = w.parentElement)
        if (getComputedStyle(w).display === "none") return !1;
      return !0;
    }
    const D = (m) => !!m.closest(".v-overlay") && !m.closest(".v-overlay--active");
    function G() {
      var x, R;
      const m = document.activeElement, w = !m || m === document.body || !!((R = (x = a.value) == null ? void 0 : x.contentEl) != null && R.contains(m)) || D(m), $ = d.openers.find(
        (H) => H.isConnected && H !== document.body && V(H) && !D(H)
      );
      w && ($ == null || $.focus()), d.openers = [];
    }
    return ke(
      () => n.modelValue,
      async (m) => {
        if (m) {
          d.openers = k();
          return;
        }
        await Ve(), G();
      },
      { immediate: !0 }
    ), et(() => Ci(d)), qe(() => {
      Ni(d), Ve(G);
    }), (m, w) => (h(), K(I(Xt), re({
      ref_key: "dialog",
      ref: a,
      class: "gs-side-sheet-root",
      "content-class": l(),
      "content-props": c(),
      scrim: "var(--ui-scrim)",
      opacity: 0.28,
      transition: "gs-side-sheet",
      "model-value": e.modelValue,
      width: e.width,
      "aria-labelledby": e.title && !e.ariaLabel && !m.$slots.header ? I(o) : void 0,
      "aria-label": e.ariaLabel ?? (m.$slots.header ? e.title : void 0)
    }, r(), {
      "onUpdate:modelValue": g,
      onAfterLeave: w[0] || (w[0] = ($) => i("afterLeave"))
    }), {
      default: M(() => {
        var $, x;
        return [
          S("div", wi, [
            S("div", _i, [
              j(m.$slots, "header", { close: f }, () => [
                e.title ? (h(), b("h2", {
                  key: 0,
                  id: I(o),
                  class: "gs-side-sheet__title"
                }, O(e.title), 9, bi)) : z("", !0)
              ])
            ]),
            S("button", {
              type: "button",
              class: "gs-side-sheet__close",
              "aria-label": e.closeLabel || I(F)("close"),
              onClick: f
            }, [
              q(I(me), { "aria-hidden": "true" }, {
                default: M(() => [...w[1] || (w[1] = [
                  ae("mdi-close", -1)
                ])]),
                _: 1
              })
            ], 8, ki)
          ]),
          S("div", yi, [
            j(m.$slots, "default")
          ]),
          q(I(ye), {
            nodes: (x = ($ = m.$slots).footer) == null ? void 0 : x.call($),
            class: "gs-side-sheet__footer"
          }, null, 8, ["nodes"])
        ];
      }),
      _: 3
    }, 16, ["content-class", "content-props", "model-value", "width", "aria-labelledby", "aria-label"]));
  }
}), Ei = { class: "gs-empty-state" }, Di = {
  key: 0,
  class: "gs-empty-state__text"
}, Si = /* @__PURE__ */ Y({
  name: "GsEmptyState",
  __name: "GsEmptyState",
  props: {
    title: {},
    text: { default: void 0 },
    titleTag: { default: "h3" }
  },
  setup(e) {
    return (t, n) => {
      var i, o, s, a;
      return h(), b("div", Ei, [
        q(I(ye), {
          nodes: (o = (i = t.$slots).illustration) == null ? void 0 : o.call(i),
          class: "gs-empty-state__illustration"
        }, null, 8, ["nodes"]),
        (h(), K(Ie(e.titleTag), { class: "gs-empty-state__title" }, {
          default: M(() => [
            ae(O(e.title), 1)
          ]),
          _: 1
        })),
        e.text ? (h(), b("p", Di, O(e.text), 1)) : z("", !0),
        q(I(ye), {
          nodes: (a = (s = t.$slots).actions) == null ? void 0 : a.call(s),
          class: "gs-empty-state__actions"
        }, null, 8, ["nodes"])
      ]);
    };
  }
}), Ti = /* @__PURE__ */ Q(Si, [["__scopeId", "data-v-ad01a9b2"]]), Ai = { class: "gs-calendar__header" }, Ii = { class: "gs-calendar__body" }, Pi = 10, Li = 5, Mi = /* @__PURE__ */ Y({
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
    function o(L, v) {
      if (!L) return;
      const _ = typeof L == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(L) : null, y = _ ? new Date(+_[1], +_[2] - 1, +_[3]) : new Date(L);
      if (!Number.isNaN(y.getTime()))
        return v === "start" ? new Date(y.getFullYear(), y.getMonth(), y.getDate()) : new Date(y.getFullYear(), y.getMonth(), y.getDate(), 23, 59, 59, 999);
    }
    const s = A(() => o(n.min, "start")), a = A(() => o(n.max, "end")), l = A(
      () => n.modelValue ? [].concat(n.modelValue) : []
    ), u = A(() => {
      const [L] = l.value, v = l.value[l.value.length - 1];
      if (!n.range || l.value.length < 2) return l.value;
      const _ = [];
      for (const y = new Date(L); y <= v; y.setDate(y.getDate() + 1))
        _.push(new Date(y.getFullYear(), y.getMonth(), y.getDate()));
      return _;
    });
    function r() {
      const L = l.value[0] ?? /* @__PURE__ */ new Date();
      return s.value && L < s.value ? s.value : a.value && L > a.value ? a.value : L;
    }
    const c = Z(r().getMonth()), d = Z(r().getFullYear()), f = Z("days"), g = A(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(d.value, c.value, 1))
    ), E = (/* @__PURE__ */ new Date()).getFullYear(), k = A(() => s.value ?? new Date(E - Pi, 0, 1)), V = A(() => a.value ?? new Date(E + Li, 11, 31)), D = A(
      () => !s.value || new Date(d.value, c.value, 1) > s.value
    ), G = A(
      () => !a.value || new Date(d.value, c.value + 1, 1) <= a.value
    );
    function m(L, v) {
      if (!n.allowedDates) return !0;
      for (const _ = new Date(L); _ <= v; _.setDate(_.getDate() + 1))
        if (n.allowedDates(new Date(_))) return !0;
      return !1;
    }
    const w = (L) => m(new Date(d.value, L, 1), new Date(d.value, L + 1, 0)), $ = (L) => m(new Date(L, 0, 1), new Date(L, 11, 31));
    function x(L) {
      f.value = f.value === L ? "days" : L;
    }
    function R(L) {
      const v = new Date(d.value, c.value + L, 1);
      c.value = v.getMonth(), d.value = v.getFullYear();
    }
    function H(L) {
      c.value = L, f.value = "days";
    }
    function ie(L) {
      d.value = L, f.value = "days";
    }
    function ue(L) {
      L.stopPropagation();
    }
    function ee(L) {
      const v = [].concat(L).map((y) => new Date(y));
      if (!n.range) {
        v[0] && i("update:modelValue", v[0]);
        return;
      }
      const [_] = l.value;
      if (!v.length && l.value.length === 1 && _) {
        const y = new Date(_.getFullYear(), _.getMonth(), _.getDate(), 23, 59, 59, 999);
        i("update:modelValue", [_, y]);
      } else i("update:modelValue", v);
    }
    return (L, v) => (h(), K(ln, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: Ee(ue, ["enter"])
    }, {
      default: M(() => [
        S("div", Ai, [
          q(Le, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": f.value === "months",
            onClick: v[0] || (v[0] = (_) => x("months"))
          }, {
            default: M(() => [
              ae(O(g.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          q(Le, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": f.value === "years",
            onClick: v[1] || (v[1] = (_) => x("years"))
          }, {
            default: M(() => [
              ae(O(d.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          q(an),
          S("div", {
            class: J(["gs-calendar__steps", { "gs-calendar__steps--hidden": f.value !== "days" }])
          }, [
            q(Le, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !D.value,
              onClick: v[2] || (v[2] = (_) => R(-1))
            }, null, 8, ["disabled"]),
            q(Le, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !G.value,
              onClick: v[3] || (v[3] = (_) => R(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        S("div", Ii, [
          f.value === "months" ? (h(), K(nn, {
            key: 0,
            "model-value": c.value,
            year: d.value,
            min: s.value,
            max: a.value,
            "allowed-months": w,
            color: "green",
            "onUpdate:modelValue": H
          }, null, 8, ["model-value", "year", "min", "max"])) : f.value === "years" ? (h(), K(sn, {
            key: 1,
            "model-value": d.value,
            min: k.value,
            max: V.value,
            "allowed-years": $,
            color: "green",
            "onUpdate:modelValue": ie
          }, null, 8, ["model-value", "min", "max"])) : (h(), K(on, {
            key: 2,
            "model-value": u.value,
            month: c.value,
            year: d.value,
            min: s.value,
            max: a.value,
            multiple: e.range ? "range" : !1,
            "allowed-dates": e.allowedDates,
            color: "green",
            "weeks-in-month": "static",
            "onUpdate:modelValue": ee,
            "onUpdate:month": v[4] || (v[4] = (_) => c.value = _),
            "onUpdate:year": v[5] || (v[5] = (_) => d.value = _)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), vt = /* @__PURE__ */ Q(Mi, [["__scopeId", "data-v-8259688d"]]), Bi = ["aria-busy"], Gi = { class: "gs-filter__title" }, xi = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], Oi = { class: "gs-filter__title" }, ot = 48, Fi = /* @__PURE__ */ Y({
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
    function o(m, w) {
      if (m.date) return c(m, w.currentTarget);
      m.value !== n.modelValue && i("update:modelValue", m.value);
    }
    const s = Z(null), a = Z(), l = Z(null), u = A(() => n.categories.some((m) => m.date)), r = A({
      get: () => !!s.value,
      set: (m) => {
        m || (s.value = null);
      }
    });
    function c(m, w) {
      a.value = w, l.value = m.value === n.modelValue ? n.date : null, s.value = m;
    }
    ke(s, (m, w) => {
      var $, x;
      m || !w || ($ = document.activeElement) != null && $.closest(".gs-filter__calendar") && ((x = a.value) == null || x.focus({ preventScroll: !0 }));
    });
    function d(m) {
      const w = s.value;
      !w || !m || (l.value = m, !(w.date === "range" && (!Array.isArray(m) || m.length < 2)) && (i("update:date", m), w.value !== n.modelValue && i("update:modelValue", w.value), s.value = null));
    }
    const f = A(
      () => n.categories.length ? n.categories : [1, 2, 3].map((m) => ({ title: "", value: `placeholder-${m}` }))
    ), g = Z(null), E = Z(!1), k = Z(!1);
    function V() {
      const m = g.value;
      m && (E.value = m.scrollLeft > 1, k.value = m.scrollLeft + m.clientWidth < m.scrollWidth - 1);
    }
    function D(m) {
      var H, ie;
      const w = g.value, $ = w == null ? void 0 : w.querySelector(".gs-filter__option--active");
      if (!w || !$) return;
      const x = $.offsetLeft, R = x + $.offsetWidth;
      x < w.scrollLeft ? (H = w.scrollTo) == null || H.call(w, { left: x - ot, behavior: m }) : R > w.scrollLeft + w.clientWidth && ((ie = w.scrollTo) == null || ie.call(w, { left: R + ot - w.clientWidth, behavior: m }));
    }
    let G;
    return et(() => {
      D("auto"), V(), typeof ResizeObserver < "u" && g.value && (G = new ResizeObserver(V), G.observe(g.value));
    }), qe(() => G == null ? void 0 : G.disconnect()), ke(
      () => n.modelValue,
      () => D("smooth"),
      { flush: "post" }
    ), ke(() => n.categories, V, { flush: "post" }), ke(
      () => n.loading,
      () => {
        D("auto"), V();
      },
      { flush: "post" }
    ), (m, w) => (h(), b("div", {
      ref_key: "root",
      ref: g,
      class: J([
        "gs-filter",
        `gs-filter--${e.variant}`,
        {
          "gs-filter--small": e.size === "small",
          "gs-filter--fade-start": E.value,
          "gs-filter--fade-end": k.value
        }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: V
    }, [
      e.loading ? (h(!0), b(oe, { key: 0 }, fe(f.value, ($) => (h(), b("span", {
        key: $.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        j(m.$slots, "icon", {
          category: $,
          active: !1
        }, void 0, !0),
        S("span", Gi, O($.title), 1)
      ]))), 128)) : (h(!0), b(oe, { key: 1 }, fe(e.categories, ($) => {
        var x;
        return h(), b("button", {
          key: $.value,
          type: "button",
          class: J([
            "gs-filter__option",
            { "gs-filter__option--active": $.value === e.modelValue }
          ]),
          style: de(
            $.activeColor ? { "--gs-filter-active-bg": $.activeColor } : void 0
          ),
          disabled: $.disabled,
          "aria-pressed": $.value === e.modelValue,
          "aria-haspopup": $.date ? "dialog" : void 0,
          "aria-expanded": $.date ? ((x = s.value) == null ? void 0 : x.value) === $.value : void 0,
          onClick: (R) => o($, R)
        }, [
          j(m.$slots, "icon", {
            category: $,
            active: $.value === e.modelValue
          }, () => [
            $.date ? (h(), K(nt, {
              key: 0,
              icon: $.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : z("", !0)
          ], !0),
          S("span", Oi, O($.title), 1)
        ], 14, xi);
      }), 128)),
      u.value ? (h(), K(ut, {
        key: 2,
        modelValue: r.value,
        "onUpdate:modelValue": w[0] || (w[0] = ($) => r.value = $),
        target: a.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: M(() => {
          var $;
          return [
            q(vt, {
              "model-value": l.value,
              range: (($ = s.value) == null ? void 0 : $.date) === "range",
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
    ], 42, Bi));
  }
}), qi = /* @__PURE__ */ Q(Fi, [["__scopeId", "data-v-44304118"]]), zi = Y({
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
}), Ri = { class: "gs-tabs" }, Ui = ["disabled", "onClick"];
function Zi(e, t, n, i, o, s) {
  return h(), b("div", Ri, [
    (h(!0), b(oe, null, fe(e.tabs, (a, l) => (h(), b("button", {
      key: l,
      class: J(["gs-tab", { active: e.modelValue === a.value }]),
      disabled: a.disabled,
      onClick: (u) => e.selectTab(a)
    }, O(a.label), 11, Ui))), 128))
  ]);
}
const Wi = /* @__PURE__ */ Q(zi, [["render", Zi], ["__scopeId", "data-v-b020e60d"]]), Hi = ["src"], Ki = /* @__PURE__ */ Y({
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
    }, n = e, i = A(
      () => n.status ? t[n.status] : n.backgroundColor
    ), o = A(() => n.pill || !!n.status), s = A(() => n.bold || !!n.status), a = A(() => {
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
    }), l = A(() => {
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
          return a.value;
        default:
          return "var(--ui-green)";
      }
    }), u = A(() => {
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
    return (r, c) => (h(), b("div", {
      style: de({
        backgroundColor: `${u.value}`,
        gap: e.label ? o.value ? "6px" : "4px" : "0"
      }),
      class: J(["gs-tag", { "gs-tag--pill": o.value, "gs-tag--small": e.size === "small" }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (h(), K(nt, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: de({ color: l.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (h(), b("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Hi)) : z("", !0),
      S("span", {
        style: de({ color: a.value, fontWeight: s.value ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, O(e.label), 5)
    ], 6));
  }
}), Yi = /* @__PURE__ */ Q(Ki, [["__scopeId", "data-v-ac620d89"]]), ji = /* @__PURE__ */ Y({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (t, n) => (h(), K(rn, re({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, t.$attrs), ze({ _: 2 }, [
      fe(t.$slots, (i, o) => ({
        name: o,
        fn: M((s) => [
          j(t.$slots, o, qt(zt(s ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), Xi = /* @__PURE__ */ Q(ji, [["__scopeId", "data-v-8b972813"]]), Ji = /* @__PURE__ */ Y({
  name: "GsDivider",
  __name: "GsDivider",
  props: {
    color: { default: "grey200" },
    length: { default: "100%" },
    thickness: { default: "thick" },
    margin: { default: "0" }
  },
  setup(e) {
    const t = e, n = A(() => {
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
    return (i, o) => (h(), b("hr", {
      style: de({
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
}), Qi = /* @__PURE__ */ Q(Ji, [["__scopeId", "data-v-77a02199"]]);
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var De = 9e15, Ne = 1e9, Ke = "0123456789abcdef", xe = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", Oe = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Ye = {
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
  minE: -De,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: De,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, wt, _e, P = !0, Re = "[DecimalError] ", Ce = Re + "Invalid argument: ", _t = Re + "Precision limit exceeded", bt = Re + "crypto unavailable", kt = "[object Decimal]", se = Math.floor, te = Math.pow, es = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, ts = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, ns = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, yt = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, he = 1e7, T = 7, is = 9007199254740991, ss = xe.length - 1, je = Oe.length - 1, p = { toStringTag: kt };
p.absoluteValue = p.abs = function() {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), N(e);
};
p.ceil = function() {
  return N(new this.constructor(this), this.e + 1, 2);
};
p.clampedTo = p.clamp = function(e, t) {
  var n, i = this, o = i.constructor;
  if (e = new o(e), t = new o(t), !e.s || !t.s) return new o(NaN);
  if (e.gt(t)) throw Error(Ce + t);
  return n = i.cmp(e), n < 0 ? e : i.cmp(t) > 0 ? t : new o(i);
};
p.comparedTo = p.cmp = function(e) {
  var t, n, i, o, s = this, a = s.d, l = (e = new s.constructor(e)).d, u = s.s, r = e.s;
  if (!a || !l)
    return !u || !r ? NaN : u !== r ? u : a === l ? 0 : !a ^ u < 0 ? 1 : -1;
  if (!a[0] || !l[0]) return a[0] ? u : l[0] ? -r : 0;
  if (u !== r) return u;
  if (s.e !== e.e) return s.e > e.e ^ u < 0 ? 1 : -1;
  for (i = a.length, o = l.length, t = 0, n = i < o ? i : o; t < n; ++t)
    if (a[t] !== l[t]) return a[t] > l[t] ^ u < 0 ? 1 : -1;
  return i === o ? 0 : i > o ^ u < 0 ? 1 : -1;
};
p.cosine = p.cos = function() {
  var e, t, n = this, i = n.constructor;
  return n.d ? n.d[0] ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + T, i.rounding = 1, n = os(i, Et(i, n)), i.precision = e, i.rounding = t, N(_e == 2 || _e == 3 ? n.neg() : n, e, t, !0)) : new i(1) : new i(NaN);
};
p.cubeRoot = p.cbrt = function() {
  var e, t, n, i, o, s, a, l, u, r, c = this, d = c.constructor;
  if (!c.isFinite() || c.isZero()) return new d(c);
  for (P = !1, s = c.s * te(c.s * c, 1 / 3), !s || Math.abs(s) == 1 / 0 ? (n = ne(c.d), e = c.e, (s = (e - n.length + 1) % 3) && (n += s == 1 || s == -2 ? "0" : "00"), s = te(n, 1 / 3), e = se((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), s == 1 / 0 ? n = "5e" + e : (n = s.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), i = new d(n), i.s = c.s) : i = new d(s.toString()), a = (e = d.precision) + 3; ; )
    if (l = i, u = l.times(l).times(l), r = u.plus(c), i = W(r.plus(c).times(l), r.plus(u), a + 2, 1), ne(l.d).slice(0, a) === (n = ne(i.d)).slice(0, a))
      if (n = n.slice(a - 3, a + 1), n == "9999" || !o && n == "4999") {
        if (!o && (N(l, e + 1, 0), l.times(l).times(l).eq(c))) {
          i = l;
          break;
        }
        a += 4, o = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (N(i, e + 1, 1), t = !i.times(i).times(i).eq(c));
        break;
      }
  return P = !0, N(i, e, d.rounding, t);
};
p.decimalPlaces = p.dp = function() {
  var e, t = this.d, n = NaN;
  if (t) {
    if (e = t.length - 1, n = (e - se(this.e / T)) * T, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
    n < 0 && (n = 0);
  }
  return n;
};
p.dividedBy = p.div = function(e) {
  return W(this, new this.constructor(e));
};
p.dividedToIntegerBy = p.divToInt = function(e) {
  var t = this, n = t.constructor;
  return N(W(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
p.equals = p.eq = function(e) {
  return this.cmp(e) === 0;
};
p.floor = function() {
  return N(new this.constructor(this), this.e + 1, 3);
};
p.greaterThan = p.gt = function(e) {
  return this.cmp(e) > 0;
};
p.greaterThanOrEqualTo = p.gte = function(e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
p.hyperbolicCosine = p.cosh = function() {
  var e, t, n, i, o, s = this, a = s.constructor, l = new a(1);
  if (!s.isFinite()) return new a(s.s ? 1 / 0 : NaN);
  if (s.isZero()) return l;
  n = a.precision, i = a.rounding, a.precision = n + Math.max(s.e, s.sd()) + 4, a.rounding = 1, o = s.d.length, o < 32 ? (e = Math.ceil(o / 3), t = (1 / Ze(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), s = Se(a, 1, s.times(t), new a(1), !0);
  for (var u, r = e, c = new a(8); r--; )
    u = s.times(s), s = l.minus(u.times(c.minus(u.times(c))));
  return N(s, a.precision = n, a.rounding = i, !0);
};
p.hyperbolicSine = p.sinh = function() {
  var e, t, n, i, o = this, s = o.constructor;
  if (!o.isFinite() || o.isZero()) return new s(o);
  if (t = s.precision, n = s.rounding, s.precision = t + Math.max(o.e, o.sd()) + 4, s.rounding = 1, i = o.d.length, i < 3)
    o = Se(s, 2, o, o, !0);
  else {
    e = 1.4 * Math.sqrt(i), e = e > 16 ? 16 : e | 0, o = o.times(1 / Ze(5, e)), o = Se(s, 2, o, o, !0);
    for (var a, l = new s(5), u = new s(16), r = new s(20); e--; )
      a = o.times(o), o = o.times(l.plus(a.times(u.times(a).plus(r))));
  }
  return s.precision = t, s.rounding = n, N(o, t, n, !0);
};
p.hyperbolicTangent = p.tanh = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 7, i.rounding = 1, W(n.sinh(), n.cosh(), i.precision = e, i.rounding = t)) : new i(n.s);
};
p.inverseCosine = p.acos = function() {
  var e = this, t = e.constructor, n = e.abs().cmp(1), i = t.precision, o = t.rounding;
  return n !== -1 ? n === 0 ? e.isNeg() ? ge(t, i, o) : new t(0) : new t(NaN) : e.isZero() ? ge(t, i + 4, o).times(0.5) : (t.precision = i + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = i, t.rounding = o, e.times(2));
};
p.inverseHyperbolicCosine = p.acosh = function() {
  var e, t, n = this, i = n.constructor;
  return n.lte(1) ? new i(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = i.precision, t = i.rounding, i.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, i.rounding = 1, P = !1, n = n.times(n).minus(1).sqrt().plus(n), P = !0, i.precision = e, i.rounding = t, n.ln()) : new i(n);
};
p.inverseHyperbolicSine = p.asinh = function() {
  var e, t, n = this, i = n.constructor;
  return !n.isFinite() || n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, i.rounding = 1, P = !1, n = n.times(n).plus(1).sqrt().plus(n), P = !0, i.precision = e, i.rounding = t, n.ln());
};
p.inverseHyperbolicTangent = p.atanh = function() {
  var e, t, n, i, o = this, s = o.constructor;
  return o.isFinite() ? o.e >= 0 ? new s(o.abs().eq(1) ? o.s / 0 : o.isZero() ? o : NaN) : (e = s.precision, t = s.rounding, i = o.sd(), Math.max(i, e) < 2 * -o.e - 1 ? N(new s(o), e, t, !0) : (s.precision = n = i - o.e, o = W(o.plus(1), new s(1).minus(o), n + e, 1), s.precision = e + 4, s.rounding = 1, o = o.ln(), s.precision = e, s.rounding = t, o.times(0.5))) : new s(NaN);
};
p.inverseSine = p.asin = function() {
  var e, t, n, i, o = this, s = o.constructor;
  return o.isZero() ? new s(o) : (t = o.abs().cmp(1), n = s.precision, i = s.rounding, t !== -1 ? t === 0 ? (e = ge(s, n + 4, i).times(0.5), e.s = o.s, e) : new s(NaN) : (s.precision = n + 6, s.rounding = 1, o = o.div(new s(1).minus(o.times(o)).sqrt().plus(1)).atan(), s.precision = n, s.rounding = i, o.times(2)));
};
p.inverseTangent = p.atan = function() {
  var e, t, n, i, o, s, a, l, u, r = this, c = r.constructor, d = c.precision, f = c.rounding;
  if (r.isFinite()) {
    if (r.isZero())
      return new c(r);
    if (r.abs().eq(1) && d + 4 <= je)
      return a = ge(c, d + 4, f).times(0.25), a.s = r.s, a;
  } else {
    if (!r.s) return new c(NaN);
    if (d + 4 <= je)
      return a = ge(c, d + 4, f).times(0.5), a.s = r.s, a;
  }
  for (c.precision = l = d + 10, c.rounding = 1, n = Math.min(28, l / T + 2 | 0), e = n; e; --e) r = r.div(r.times(r).plus(1).sqrt().plus(1));
  for (P = !1, t = Math.ceil(l / T), i = 1, u = r.times(r), a = new c(r), o = r; e !== -1; )
    if (o = o.times(u), s = a.minus(o.div(i += 2)), o = o.times(u), a = s.plus(o.div(i += 2)), a.d[t] !== void 0) for (e = t; a.d[e] === s.d[e] && e--; ) ;
  return n && (a = a.times(2 << n - 1)), P = !0, N(a, c.precision = d, c.rounding = f, !0);
};
p.isFinite = function() {
  return !!this.d;
};
p.isInteger = p.isInt = function() {
  return !!this.d && se(this.e / T) > this.d.length - 2;
};
p.isNaN = function() {
  return !this.s;
};
p.isNegative = p.isNeg = function() {
  return this.s < 0;
};
p.isPositive = p.isPos = function() {
  return this.s > 0;
};
p.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
p.lessThan = p.lt = function(e) {
  return this.cmp(e) < 0;
};
p.lessThanOrEqualTo = p.lte = function(e) {
  return this.cmp(e) < 1;
};
p.logarithm = p.log = function(e) {
  var t, n, i, o, s, a, l, u, r = this, c = r.constructor, d = c.precision, f = c.rounding, g = 5;
  if (e == null)
    e = new c(10), t = !0;
  else {
    if (e = new c(e), n = e.d, e.s < 0 || !n || !n[0] || e.eq(1)) return new c(NaN);
    t = e.eq(10);
  }
  if (n = r.d, r.s < 0 || !n || !n[0] || r.eq(1))
    return new c(n && !n[0] ? -1 / 0 : r.s != 1 ? NaN : n ? 0 : 1 / 0);
  if (t)
    if (n.length > 1)
      s = !0;
    else {
      for (o = n[0]; o % 10 === 0; ) o /= 10;
      s = o !== 1;
    }
  if (P = !1, l = d + g, a = $e(r, l), i = t ? Fe(c, l + 10) : $e(e, l), u = W(a, i, l, 1), Ae(u.d, o = d, f))
    do
      if (l += 10, a = $e(r, l), i = t ? Fe(c, l + 10) : $e(e, l), u = W(a, i, l, 1), !s) {
        +ne(u.d).slice(o + 1, o + 15) + 1 == 1e14 && (u = N(u, d + 1, 0));
        break;
      }
    while (Ae(u.d, o += 10, f));
  return P = !0, N(u, d, f);
};
p.minus = p.sub = function(e) {
  var t, n, i, o, s, a, l, u, r, c, d, f, g = this, E = g.constructor;
  if (e = new E(e), !g.d || !e.d)
    return !g.s || !e.s ? e = new E(NaN) : g.d ? e.s = -e.s : e = new E(e.d || g.s !== e.s ? g : NaN), e;
  if (g.s != e.s)
    return e.s = -e.s, g.plus(e);
  if (r = g.d, f = e.d, l = E.precision, u = E.rounding, !r[0] || !f[0]) {
    if (f[0]) e.s = -e.s;
    else if (r[0]) e = new E(g);
    else return new E(u === 3 ? -0 : 0);
    return P ? N(e, l, u) : e;
  }
  if (n = se(e.e / T), c = se(g.e / T), r = r.slice(), s = c - n, s) {
    for (d = s < 0, d ? (t = r, s = -s, a = f.length) : (t = f, n = c, a = r.length), i = Math.max(Math.ceil(l / T), a) + 2, s > i && (s = i, t.length = 1), t.reverse(), i = s; i--; ) t.push(0);
    t.reverse();
  } else {
    for (i = r.length, a = f.length, d = i < a, d && (a = i), i = 0; i < a; i++)
      if (r[i] != f[i]) {
        d = r[i] < f[i];
        break;
      }
    s = 0;
  }
  for (d && (t = r, r = f, f = t, e.s = -e.s), a = r.length, i = f.length - a; i > 0; --i) r[a++] = 0;
  for (i = f.length; i > s; ) {
    if (r[--i] < f[i]) {
      for (o = i; o && r[--o] === 0; ) r[o] = he - 1;
      --r[o], r[i] += he;
    }
    r[i] -= f[i];
  }
  for (; r[--a] === 0; ) r.pop();
  for (; r[0] === 0; r.shift()) --n;
  return r[0] ? (e.d = r, e.e = Ue(r, n), P ? N(e, l, u) : e) : new E(u === 3 ? -0 : 0);
};
p.modulo = p.mod = function(e) {
  var t, n = this, i = n.constructor;
  return e = new i(e), !n.d || !e.s || e.d && !e.d[0] ? new i(NaN) : !e.d || n.d && !n.d[0] ? N(new i(n), i.precision, i.rounding) : (P = !1, i.modulo == 9 ? (t = W(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = W(n, e, 0, i.modulo, 1), t = t.times(e), P = !0, n.minus(t));
};
p.naturalExponential = p.exp = function() {
  return Xe(this);
};
p.naturalLogarithm = p.ln = function() {
  return $e(this);
};
p.negated = p.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, N(e);
};
p.plus = p.add = function(e) {
  var t, n, i, o, s, a, l, u, r, c, d = this, f = d.constructor;
  if (e = new f(e), !d.d || !e.d)
    return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
  if (d.s != e.s)
    return e.s = -e.s, d.minus(e);
  if (r = d.d, c = e.d, l = f.precision, u = f.rounding, !r[0] || !c[0])
    return c[0] || (e = new f(d)), P ? N(e, l, u) : e;
  if (s = se(d.e / T), i = se(e.e / T), r = r.slice(), o = s - i, o) {
    for (o < 0 ? (n = r, o = -o, a = c.length) : (n = c, i = s, a = r.length), s = Math.ceil(l / T), a = s > a ? s + 1 : a + 1, o > a && (o = a, n.length = 1), n.reverse(); o--; ) n.push(0);
    n.reverse();
  }
  for (a = r.length, o = c.length, a - o < 0 && (o = a, n = c, c = r, r = n), t = 0; o; )
    t = (r[--o] = r[o] + c[o] + t) / he | 0, r[o] %= he;
  for (t && (r.unshift(t), ++i), a = r.length; r[--a] == 0; ) r.pop();
  return e.d = r, e.e = Ue(r, i), P ? N(e, l, u) : e;
};
p.precision = p.sd = function(e) {
  var t, n = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ce + e);
  return n.d ? (t = $t(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
};
p.round = function() {
  var e = this, t = e.constructor;
  return N(new t(e), e.e + 1, t.rounding);
};
p.sine = p.sin = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + Math.max(n.e, n.sd()) + T, i.rounding = 1, n = ls(i, Et(i, n)), i.precision = e, i.rounding = t, N(_e > 2 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
p.squareRoot = p.sqrt = function() {
  var e, t, n, i, o, s, a = this, l = a.d, u = a.e, r = a.s, c = a.constructor;
  if (r !== 1 || !l || !l[0])
    return new c(!r || r < 0 && (!l || l[0]) ? NaN : l ? a : 1 / 0);
  for (P = !1, r = Math.sqrt(+a), r == 0 || r == 1 / 0 ? (t = ne(l), (t.length + u) % 2 == 0 && (t += "0"), r = Math.sqrt(t), u = se((u + 1) / 2) - (u < 0 || u % 2), r == 1 / 0 ? t = "5e" + u : (t = r.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + u), i = new c(t)) : i = new c(r.toString()), n = (u = c.precision) + 3; ; )
    if (s = i, i = s.plus(W(a, s, n + 2, 1)).times(0.5), ne(s.d).slice(0, n) === (t = ne(i.d)).slice(0, n))
      if (t = t.slice(n - 3, n + 1), t == "9999" || !o && t == "4999") {
        if (!o && (N(s, u + 1, 0), s.times(s).eq(a))) {
          i = s;
          break;
        }
        n += 4, o = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (N(i, u + 1, 1), e = !i.times(i).eq(a));
        break;
      }
  return P = !0, N(i, u, c.rounding, e);
};
p.tangent = p.tan = function() {
  var e, t, n = this, i = n.constructor;
  return n.isFinite() ? n.isZero() ? new i(n) : (e = i.precision, t = i.rounding, i.precision = e + 10, i.rounding = 1, n = n.sin(), n.s = 1, n = W(n, new i(1).minus(n.times(n)).sqrt(), e + 10, 0), i.precision = e, i.rounding = t, N(_e == 2 || _e == 4 ? n.neg() : n, e, t, !0)) : new i(NaN);
};
p.times = p.mul = function(e) {
  var t, n, i, o, s, a, l, u, r, c = this, d = c.constructor, f = c.d, g = (e = new d(e)).d;
  if (e.s *= c.s, !f || !f[0] || !g || !g[0])
    return new d(!e.s || f && !f[0] && !g || g && !g[0] && !f ? NaN : !f || !g ? e.s / 0 : e.s * 0);
  for (n = se(c.e / T) + se(e.e / T), u = f.length, r = g.length, u < r && (s = f, f = g, g = s, a = u, u = r, r = a), s = [], a = u + r, i = a; i--; ) s.push(0);
  for (i = r; --i >= 0; ) {
    for (t = 0, o = u + i; o > i; )
      l = s[o] + g[i] * f[o - i - 1] + t, s[o--] = l % he | 0, t = l / he | 0;
    s[o] = (s[o] + t) % he | 0;
  }
  for (; !s[--a]; ) s.pop();
  return t ? ++n : s.shift(), e.d = s, e.e = Ue(s, n), P ? N(e, d.precision, d.rounding) : e;
};
p.toBinary = function(e, t) {
  return st(this, 2, e, t);
};
p.toDecimalPlaces = p.toDP = function(e, t) {
  var n = this, i = n.constructor;
  return n = new i(n), e === void 0 ? n : (le(e, 0, Ne), t === void 0 ? t = i.rounding : le(t, 0, 8), N(n, e + n.e + 1, t));
};
p.toExponential = function(e, t) {
  var n, i = this, o = i.constructor;
  return e === void 0 ? n = ve(i, !0) : (le(e, 0, Ne), t === void 0 ? t = o.rounding : le(t, 0, 8), i = N(new o(i), e + 1, t), n = ve(i, !0, e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
p.toFixed = function(e, t) {
  var n, i, o = this, s = o.constructor;
  return e === void 0 ? n = ve(o) : (le(e, 0, Ne), t === void 0 ? t = s.rounding : le(t, 0, 8), i = N(new s(o), e + o.e + 1, t), n = ve(i, !1, e + i.e + 1)), o.isNeg() && !o.isZero() ? "-" + n : n;
};
p.toFraction = function(e) {
  var t, n, i, o, s, a, l, u, r, c, d, f, g = this, E = g.d, k = g.constructor;
  if (!E) return new k(g);
  if (r = n = new k(1), i = u = new k(0), t = new k(i), s = t.e = $t(E) - g.e - 1, a = s % T, t.d[0] = te(10, a < 0 ? T + a : a), e == null)
    e = s > 0 ? t : r;
  else {
    if (l = new k(e), !l.isInt() || l.lt(r)) throw Error(Ce + l);
    e = l.gt(t) ? s > 0 ? t : r : l;
  }
  for (P = !1, l = new k(ne(E)), c = k.precision, k.precision = s = E.length * T * 2; d = W(l, t, 0, 1, 1), o = n.plus(d.times(i)), o.cmp(e) != 1; )
    n = i, i = o, o = r, r = u.plus(d.times(o)), u = o, o = t, t = l.minus(d.times(o)), l = o;
  return o = W(e.minus(n), i, 0, 1, 1), u = u.plus(o.times(r)), n = n.plus(o.times(i)), u.s = r.s = g.s, f = W(r, i, s, 1).minus(g).abs().cmp(W(u, n, s, 1).minus(g).abs()) < 1 ? [r, i] : [u, n], k.precision = c, P = !0, f;
};
p.toHexadecimal = p.toHex = function(e, t) {
  return st(this, 16, e, t);
};
p.toNearest = function(e, t) {
  var n = this, i = n.constructor;
  if (n = new i(n), e == null) {
    if (!n.d) return n;
    e = new i(1), t = i.rounding;
  } else {
    if (e = new i(e), t === void 0 ? t = i.rounding : le(t, 0, 8), !n.d) return e.s ? n : e;
    if (!e.d)
      return e.s && (e.s = n.s), e;
  }
  return e.d[0] ? (P = !1, n = W(n, e, 0, t, 1).times(e), P = !0, N(n)) : (e.s = n.s, n = e), n;
};
p.toNumber = function() {
  return +this;
};
p.toOctal = function(e, t) {
  return st(this, 8, e, t);
};
p.toPower = p.pow = function(e) {
  var t, n, i, o, s, a, l = this, u = l.constructor, r = +(e = new u(e));
  if (!l.d || !e.d || !l.d[0] || !e.d[0]) return new u(te(+l, r));
  if (l = new u(l), l.eq(1)) return l;
  if (i = u.precision, s = u.rounding, e.eq(1)) return N(l, i, s);
  if (t = se(e.e / T), t >= e.d.length - 1 && (n = r < 0 ? -r : r) <= is)
    return o = Ct(u, l, n, i), e.s < 0 ? new u(1).div(o) : N(o, i, s);
  if (a = l.s, a < 0) {
    if (t < e.d.length - 1) return new u(NaN);
    if ((e.d[t] & 1) == 0 && (a = 1), l.e == 0 && l.d[0] == 1 && l.d.length == 1)
      return l.s = a, l;
  }
  return n = te(+l, r), t = n == 0 || !isFinite(n) ? se(r * (Math.log("0." + ne(l.d)) / Math.LN10 + l.e + 1)) : new u(n + "").e, t > u.maxE + 1 || t < u.minE - 1 ? new u(t > 0 ? a / 0 : 0) : (P = !1, u.rounding = l.s = 1, n = Math.min(12, (t + "").length), o = Xe(e.times($e(l, i + n)), i), o.d && (o = N(o, i + 5, 1), Ae(o.d, i, s) && (t = i + 10, o = N(Xe(e.times($e(l, t + n)), t), t + 5, 1), +ne(o.d).slice(i + 1, i + 15) + 1 == 1e14 && (o = N(o, i + 1, 0)))), o.s = a, P = !0, u.rounding = s, N(o, i, s));
};
p.toPrecision = function(e, t) {
  var n, i = this, o = i.constructor;
  return e === void 0 ? n = ve(i, i.e <= o.toExpNeg || i.e >= o.toExpPos) : (le(e, 1, Ne), t === void 0 ? t = o.rounding : le(t, 0, 8), i = N(new o(i), e, t), n = ve(i, e <= i.e || i.e <= o.toExpNeg, e)), i.isNeg() && !i.isZero() ? "-" + n : n;
};
p.toSignificantDigits = p.toSD = function(e, t) {
  var n = this, i = n.constructor;
  return e === void 0 ? (e = i.precision, t = i.rounding) : (le(e, 1, Ne), t === void 0 ? t = i.rounding : le(t, 0, 8)), N(new i(n), e, t);
};
p.toString = function() {
  var e = this, t = e.constructor, n = ve(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + n : n;
};
p.truncated = p.trunc = function() {
  return N(new this.constructor(this), this.e + 1, 1);
};
p.valueOf = p.toJSON = function() {
  var e = this, t = e.constructor, n = ve(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + n : n;
};
function ne(e) {
  var t, n, i, o = e.length - 1, s = "", a = e[0];
  if (o > 0) {
    for (s += a, t = 1; t < o; t++)
      i = e[t] + "", n = T - i.length, n && (s += be(n)), s += i;
    a = e[t], i = a + "", n = T - i.length, n && (s += be(n));
  } else if (a === 0)
    return "0";
  for (; a % 10 === 0; ) a /= 10;
  return s + a;
}
function le(e, t, n) {
  if (e !== ~~e || e < t || e > n)
    throw Error(Ce + e);
}
function Ae(e, t, n, i) {
  var o, s, a, l;
  for (s = e[0]; s >= 10; s /= 10) --t;
  return --t < 0 ? (t += T, o = 0) : (o = Math.ceil((t + 1) / T), t %= T), s = te(10, T - t), l = e[o] % s | 0, i == null ? t < 3 ? (t == 0 ? l = l / 100 | 0 : t == 1 && (l = l / 10 | 0), a = n < 4 && l == 99999 || n > 3 && l == 49999 || l == 5e4 || l == 0) : a = (n < 4 && l + 1 == s || n > 3 && l + 1 == s / 2) && (e[o + 1] / s / 100 | 0) == te(10, t - 2) - 1 || (l == s / 2 || l == 0) && (e[o + 1] / s / 100 | 0) == 0 : t < 4 ? (t == 0 ? l = l / 1e3 | 0 : t == 1 ? l = l / 100 | 0 : t == 2 && (l = l / 10 | 0), a = (i || n < 4) && l == 9999 || !i && n > 3 && l == 4999) : a = ((i || n < 4) && l + 1 == s || !i && n > 3 && l + 1 == s / 2) && (e[o + 1] / s / 1e3 | 0) == te(10, t - 3) - 1, a;
}
function Me(e, t, n) {
  for (var i, o = [0], s, a = 0, l = e.length; a < l; ) {
    for (s = o.length; s--; ) o[s] *= t;
    for (o[0] += Ke.indexOf(e.charAt(a++)), i = 0; i < o.length; i++)
      o[i] > n - 1 && (o[i + 1] === void 0 && (o[i + 1] = 0), o[i + 1] += o[i] / n | 0, o[i] %= n);
  }
  return o.reverse();
}
function os(e, t) {
  var n, i, o;
  if (t.isZero()) return t;
  i = t.d.length, i < 32 ? (n = Math.ceil(i / 3), o = (1 / Ze(4, n)).toString()) : (n = 16, o = "2.3283064365386962890625e-10"), e.precision += n, t = Se(e, 1, t.times(o), new e(1));
  for (var s = n; s--; ) {
    var a = t.times(t);
    t = a.times(a).minus(a).times(8).plus(1);
  }
  return e.precision -= n, t;
}
var W = /* @__PURE__ */ function() {
  function e(i, o, s) {
    var a, l = 0, u = i.length;
    for (i = i.slice(); u--; )
      a = i[u] * o + l, i[u] = a % s | 0, l = a / s | 0;
    return l && i.unshift(l), i;
  }
  function t(i, o, s, a) {
    var l, u;
    if (s != a)
      u = s > a ? 1 : -1;
    else
      for (l = u = 0; l < s; l++)
        if (i[l] != o[l]) {
          u = i[l] > o[l] ? 1 : -1;
          break;
        }
    return u;
  }
  function n(i, o, s, a) {
    for (var l = 0; s--; )
      i[s] -= l, l = i[s] < o[s] ? 1 : 0, i[s] = l * a + i[s] - o[s];
    for (; !i[0] && i.length > 1; ) i.shift();
  }
  return function(i, o, s, a, l, u) {
    var r, c, d, f, g, E, k, V, D, G, m, w, $, x, R, H, ie, ue, ee, L, v = i.constructor, _ = i.s == o.s ? 1 : -1, y = i.d, B = o.d;
    if (!y || !y[0] || !B || !B[0])
      return new v(
        // Return NaN if either NaN, or both Infinity or 0.
        !i.s || !o.s || (y ? B && y[0] == B[0] : !B) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          y && y[0] == 0 || !B ? _ * 0 : _ / 0
        )
      );
    for (u ? (g = 1, c = i.e - o.e) : (u = he, g = T, c = se(i.e / g) - se(o.e / g)), ee = B.length, ie = y.length, D = new v(_), G = D.d = [], d = 0; B[d] == (y[d] || 0); d++) ;
    if (B[d] > (y[d] || 0) && c--, s == null ? (x = s = v.precision, a = v.rounding) : l ? x = s + (i.e - o.e) + 1 : x = s, x < 0)
      G.push(1), E = !0;
    else {
      if (x = x / g + 2 | 0, d = 0, ee == 1) {
        for (f = 0, B = B[0], x++; (d < ie || f) && x--; d++)
          R = f * u + (y[d] || 0), G[d] = R / B | 0, f = R % B | 0;
        E = f || d < ie;
      } else {
        for (f = u / (B[0] + 1) | 0, f > 1 && (B = e(B, f, u), y = e(y, f, u), ee = B.length, ie = y.length), H = ee, m = y.slice(0, ee), w = m.length; w < ee; ) m[w++] = 0;
        L = B.slice(), L.unshift(0), ue = B[0], B[1] >= u / 2 && ++ue;
        do
          f = 0, r = t(B, m, ee, w), r < 0 ? ($ = m[0], ee != w && ($ = $ * u + (m[1] || 0)), f = $ / ue | 0, f > 1 ? (f >= u && (f = u - 1), k = e(B, f, u), V = k.length, w = m.length, r = t(k, m, V, w), r == 1 && (f--, n(k, ee < V ? L : B, V, u))) : (f == 0 && (r = f = 1), k = B.slice()), V = k.length, V < w && k.unshift(0), n(m, k, w, u), r == -1 && (w = m.length, r = t(B, m, ee, w), r < 1 && (f++, n(m, ee < w ? L : B, w, u))), w = m.length) : r === 0 && (f++, m = [0]), G[d++] = f, r && m[0] ? m[w++] = y[H] || 0 : (m = [y[H]], w = 1);
        while ((H++ < ie || m[0] !== void 0) && x--);
        E = m[0] !== void 0;
      }
      G[0] || G.shift();
    }
    if (g == 1)
      D.e = c, wt = E;
    else {
      for (d = 1, f = G[0]; f >= 10; f /= 10) d++;
      D.e = d + c * g - 1, N(D, l ? s + D.e + 1 : s, a, E);
    }
    return D;
  };
}();
function N(e, t, n, i) {
  var o, s, a, l, u, r, c, d, f, g = e.constructor;
  e: if (t != null) {
    if (d = e.d, !d) return e;
    for (o = 1, l = d[0]; l >= 10; l /= 10) o++;
    if (s = t - o, s < 0)
      s += T, a = t, c = d[f = 0], u = c / te(10, o - a - 1) % 10 | 0;
    else if (f = Math.ceil((s + 1) / T), l = d.length, f >= l)
      if (i) {
        for (; l++ <= f; ) d.push(0);
        c = u = 0, o = 1, s %= T, a = s - T + 1;
      } else
        break e;
    else {
      for (c = l = d[f], o = 1; l >= 10; l /= 10) o++;
      s %= T, a = s - T + o, u = a < 0 ? 0 : c / te(10, o - a - 1) % 10 | 0;
    }
    if (i = i || t < 0 || d[f + 1] !== void 0 || (a < 0 ? c : c % te(10, o - a - 1)), r = n < 4 ? (u || i) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (n == 4 || i || n == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (s > 0 ? a > 0 ? c / te(10, o - a) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0])
      return d.length = 0, r ? (t -= e.e + 1, d[0] = te(10, (T - t % T) % T), e.e = -t || 0) : d[0] = e.e = 0, e;
    if (s == 0 ? (d.length = f, l = 1, f--) : (d.length = f + 1, l = te(10, T - s), d[f] = a > 0 ? (c / te(10, o - a) % te(10, a) | 0) * l : 0), r)
      for (; ; )
        if (f == 0) {
          for (s = 1, a = d[0]; a >= 10; a /= 10) s++;
          for (a = d[0] += l, l = 1; a >= 10; a /= 10) l++;
          s != l && (e.e++, d[0] == he && (d[0] = 1));
          break;
        } else {
          if (d[f] += l, d[f] != he) break;
          d[f--] = 0, l = 1;
        }
    for (s = d.length; d[--s] === 0; ) d.pop();
  }
  return P && (e.e > g.maxE ? (e.d = null, e.e = NaN) : e.e < g.minE && (e.e = 0, e.d = [0])), e;
}
function ve(e, t, n) {
  if (!e.isFinite()) return Vt(e);
  var i, o = e.e, s = ne(e.d), a = s.length;
  return t ? (n && (i = n - a) > 0 ? s = s.charAt(0) + "." + s.slice(1) + be(i) : a > 1 && (s = s.charAt(0) + "." + s.slice(1)), s = s + (e.e < 0 ? "e" : "e+") + e.e) : o < 0 ? (s = "0." + be(-o - 1) + s, n && (i = n - a) > 0 && (s += be(i))) : o >= a ? (s += be(o + 1 - a), n && (i = n - o - 1) > 0 && (s = s + "." + be(i))) : ((i = o + 1) < a && (s = s.slice(0, i) + "." + s.slice(i)), n && (i = n - a) > 0 && (o + 1 === a && (s += "."), s += be(i))), s;
}
function Ue(e, t) {
  var n = e[0];
  for (t *= T; n >= 10; n /= 10) t++;
  return t;
}
function Fe(e, t, n) {
  if (t > ss)
    throw P = !0, n && (e.precision = n), Error(_t);
  return N(new e(xe), t, 1, !0);
}
function ge(e, t, n) {
  if (t > je) throw Error(_t);
  return N(new e(Oe), t, n, !0);
}
function $t(e) {
  var t = e.length - 1, n = t * T + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) n--;
    for (t = e[0]; t >= 10; t /= 10) n++;
  }
  return n;
}
function be(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function Ct(e, t, n, i) {
  var o, s = new e(1), a = Math.ceil(i / T + 4);
  for (P = !1; ; ) {
    if (n % 2 && (s = s.times(t), lt(s.d, a) && (o = !0)), n = se(n / 2), n === 0) {
      n = s.d.length - 1, o && s.d[n] === 0 && ++s.d[n];
      break;
    }
    t = t.times(t), lt(t.d, a);
  }
  return P = !0, s;
}
function at(e) {
  return e.d[e.d.length - 1] & 1;
}
function Nt(e, t, n) {
  for (var i, o, s = new e(t[0]), a = 0; ++a < t.length; ) {
    if (o = new e(t[a]), !o.s) {
      s = o;
      break;
    }
    i = s.cmp(o), (i === n || i === 0 && s.s === n) && (s = o);
  }
  return s;
}
function Xe(e, t) {
  var n, i, o, s, a, l, u, r = 0, c = 0, d = 0, f = e.constructor, g = f.rounding, E = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (P = !1, u = E) : u = t, l = new f(0.03125); e.e > -2; )
    e = e.times(l), d += 5;
  for (i = Math.log(te(2, d)) / Math.LN10 * 2 + 5 | 0, u += i, n = s = a = new f(1), f.precision = u; ; ) {
    if (s = N(s.times(e), u, 1), n = n.times(++c), l = a.plus(W(s, n, u, 1)), ne(l.d).slice(0, u) === ne(a.d).slice(0, u)) {
      for (o = d; o--; ) a = N(a.times(a), u, 1);
      if (t == null)
        if (r < 3 && Ae(a.d, u - i, g, r))
          f.precision = u += 10, n = s = l = new f(1), c = 0, r++;
        else
          return N(a, f.precision = E, g, P = !0);
      else
        return f.precision = E, a;
    }
    a = l;
  }
}
function $e(e, t) {
  var n, i, o, s, a, l, u, r, c, d, f, g = 1, E = 10, k = e, V = k.d, D = k.constructor, G = D.rounding, m = D.precision;
  if (k.s < 0 || !V || !V[0] || !k.e && V[0] == 1 && V.length == 1)
    return new D(V && !V[0] ? -1 / 0 : k.s != 1 ? NaN : V ? 0 : k);
  if (t == null ? (P = !1, c = m) : c = t, D.precision = c += E, n = ne(V), i = n.charAt(0), Math.abs(s = k.e) < 15e14) {
    for (; i < 7 && i != 1 || i == 1 && n.charAt(1) > 3; )
      k = k.times(e), n = ne(k.d), i = n.charAt(0), g++;
    s = k.e, i > 1 ? (k = new D("0." + n), s++) : k = new D(i + "." + n.slice(1));
  } else
    return r = Fe(D, c + 2, m).times(s + ""), k = $e(new D(i + "." + n.slice(1)), c - E).plus(r), D.precision = m, t == null ? N(k, m, G, P = !0) : k;
  for (d = k, u = a = k = W(k.minus(1), k.plus(1), c, 1), f = N(k.times(k), c, 1), o = 3; ; ) {
    if (a = N(a.times(f), c, 1), r = u.plus(W(a, new D(o), c, 1)), ne(r.d).slice(0, c) === ne(u.d).slice(0, c))
      if (u = u.times(2), s !== 0 && (u = u.plus(Fe(D, c + 2, m).times(s + ""))), u = W(u, new D(g), c, 1), t == null)
        if (Ae(u.d, c - E, G, l))
          D.precision = c += E, r = a = k = W(d.minus(1), d.plus(1), c, 1), f = N(k.times(k), c, 1), o = l = 1;
        else
          return N(u, D.precision = m, G, P = !0);
      else
        return D.precision = m, u;
    u = r, o += 2;
  }
}
function Vt(e) {
  return String(e.s * e.s / 0);
}
function Be(e, t) {
  var n, i, o;
  for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (i = t.search(/e/i)) > 0 ? (n < 0 && (n = i), n += +t.slice(i + 1), t = t.substring(0, i)) : n < 0 && (n = t.length), i = 0; t.charCodeAt(i) === 48; i++) ;
  for (o = t.length; t.charCodeAt(o - 1) === 48; --o) ;
  if (t = t.slice(i, o), t) {
    if (o -= i, e.e = n = n - i - 1, e.d = [], i = (n + 1) % T, n < 0 && (i += T), i < o) {
      for (i && e.d.push(+t.slice(0, i)), o -= T; i < o; ) e.d.push(+t.slice(i, i += T));
      t = t.slice(i), i = T - t.length;
    } else
      i -= o;
    for (; i--; ) t += "0";
    e.d.push(+t), P && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else
    e.e = 0, e.d = [0];
  return e;
}
function as(e, t) {
  var n, i, o, s, a, l, u, r, c;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), yt.test(t)) return Be(e, t);
  } else if (t === "Infinity" || t === "NaN")
    return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (ts.test(t))
    n = 16, t = t.toLowerCase();
  else if (es.test(t))
    n = 2;
  else if (ns.test(t))
    n = 8;
  else
    throw Error(Ce + t);
  for (s = t.search(/p/i), s > 0 ? (u = +t.slice(s + 1), t = t.substring(2, s)) : t = t.slice(2), s = t.indexOf("."), a = s >= 0, i = e.constructor, a && (t = t.replace(".", ""), l = t.length, s = l - s, o = Ct(i, new i(n), s, s * 2)), r = Me(t, n, he), c = r.length - 1, s = c; r[s] === 0; --s) r.pop();
  return s < 0 ? new i(e.s * 0) : (e.e = Ue(r, c), e.d = r, P = !1, a && (e = W(e, o, l * 4)), u && (e = e.times(Math.abs(u) < 54 ? te(2, u) : Pe.pow(2, u))), P = !0, e);
}
function ls(e, t) {
  var n, i = t.d.length;
  if (i < 3)
    return t.isZero() ? t : Se(e, 2, t, t);
  n = 1.4 * Math.sqrt(i), n = n > 16 ? 16 : n | 0, t = t.times(1 / Ze(5, n)), t = Se(e, 2, t, t);
  for (var o, s = new e(5), a = new e(16), l = new e(20); n--; )
    o = t.times(t), t = t.times(s.plus(o.times(a.times(o).minus(l))));
  return t;
}
function Se(e, t, n, i, o) {
  var s, a, l, u, r = e.precision, c = Math.ceil(r / T);
  for (P = !1, u = n.times(n), l = new e(i); ; ) {
    if (a = W(l.times(u), new e(t++ * t++), r, 1), l = o ? i.plus(a) : i.minus(a), i = W(a.times(u), new e(t++ * t++), r, 1), a = l.plus(i), a.d[c] !== void 0) {
      for (s = c; a.d[s] === l.d[s] && s--; ) ;
      if (s == -1) break;
    }
    s = l, l = i, i = a, a = s;
  }
  return P = !0, a.d.length = c + 1, a;
}
function Ze(e, t) {
  for (var n = e; --t; ) n *= e;
  return n;
}
function Et(e, t) {
  var n, i = t.s < 0, o = ge(e, e.precision, 1), s = o.times(0.5);
  if (t = t.abs(), t.lte(s))
    return _e = i ? 4 : 1, t;
  if (n = t.divToInt(o), n.isZero())
    _e = i ? 3 : 2;
  else {
    if (t = t.minus(n.times(o)), t.lte(s))
      return _e = at(n) ? i ? 2 : 3 : i ? 4 : 1, t;
    _e = at(n) ? i ? 1 : 4 : i ? 3 : 2;
  }
  return t.minus(o).abs();
}
function st(e, t, n, i) {
  var o, s, a, l, u, r, c, d, f, g = e.constructor, E = n !== void 0;
  if (E ? (le(n, 1, Ne), i === void 0 ? i = g.rounding : le(i, 0, 8)) : (n = g.precision, i = g.rounding), !e.isFinite())
    c = Vt(e);
  else {
    for (c = ve(e), a = c.indexOf("."), E ? (o = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : o = t, a >= 0 && (c = c.replace(".", ""), f = new g(1), f.e = c.length - a, f.d = Me(ve(f), 10, o), f.e = f.d.length), d = Me(c, 10, o), s = u = d.length; d[--u] == 0; ) d.pop();
    if (!d[0])
      c = E ? "0p+0" : "0";
    else {
      if (a < 0 ? s-- : (e = new g(e), e.d = d, e.e = s, e = W(e, f, n, i, 0, o), d = e.d, s = e.e, r = wt), a = d[n], l = o / 2, r = r || d[n + 1] !== void 0, r = i < 4 ? (a !== void 0 || r) && (i === 0 || i === (e.s < 0 ? 3 : 2)) : a > l || a === l && (i === 4 || r || i === 6 && d[n - 1] & 1 || i === (e.s < 0 ? 8 : 7)), d.length = n, r)
        for (; ++d[--n] > o - 1; )
          d[n] = 0, n || (++s, d.unshift(1));
      for (u = d.length; !d[u - 1]; --u) ;
      for (a = 0, c = ""; a < u; a++) c += Ke.charAt(d[a]);
      if (E) {
        if (u > 1)
          if (t == 16 || t == 8) {
            for (a = t == 16 ? 4 : 3, --u; u % a; u++) c += "0";
            for (d = Me(c, o, t), u = d.length; !d[u - 1]; --u) ;
            for (a = 1, c = "1."; a < u; a++) c += Ke.charAt(d[a]);
          } else
            c = c.charAt(0) + "." + c.slice(1);
        c = c + (s < 0 ? "p" : "p+") + s;
      } else if (s < 0) {
        for (; ++s; ) c = "0" + c;
        c = "0." + c;
      } else if (++s > u) for (s -= u; s--; ) c += "0";
      else s < u && (c = c.slice(0, s) + "." + c.slice(s));
    }
    c = (t == 16 ? "0x" : t == 2 ? "0b" : t == 8 ? "0o" : "") + c;
  }
  return e.s < 0 ? "-" + c : c;
}
function lt(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function rs(e) {
  return new this(e).abs();
}
function us(e) {
  return new this(e).acos();
}
function cs(e) {
  return new this(e).acosh();
}
function ds(e, t) {
  return new this(e).plus(t);
}
function fs(e) {
  return new this(e).asin();
}
function ms(e) {
  return new this(e).asinh();
}
function ps(e) {
  return new this(e).atan();
}
function hs(e) {
  return new this(e).atanh();
}
function gs(e, t) {
  e = new this(e), t = new this(t);
  var n, i = this.precision, o = this.rounding, s = i + 4;
  return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = ge(this, s, 1).times(t.s > 0 ? 0.25 : 0.75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? ge(this, i, o) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = ge(this, s, 1).times(0.5), n.s = e.s) : t.s < 0 ? (this.precision = s, this.rounding = 1, n = this.atan(W(e, t, s, 1)), t = ge(this, s, 1), this.precision = i, this.rounding = o, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(W(e, t, s, 1)), n;
}
function vs(e) {
  return new this(e).cbrt();
}
function ws(e) {
  return N(e = new this(e), e.e + 1, 2);
}
function _s(e, t, n) {
  return new this(e).clamp(t, n);
}
function bs(e) {
  if (!e || typeof e != "object") throw Error(Re + "Object expected");
  var t, n, i, o = e.defaults === !0, s = [
    "precision",
    1,
    Ne,
    "rounding",
    0,
    8,
    "toExpNeg",
    -De,
    0,
    "toExpPos",
    0,
    De,
    "maxE",
    0,
    De,
    "minE",
    -De,
    0,
    "modulo",
    0,
    9
  ];
  for (t = 0; t < s.length; t += 3)
    if (n = s[t], o && (this[n] = Ye[n]), (i = e[n]) !== void 0)
      if (se(i) === i && i >= s[t + 1] && i <= s[t + 2]) this[n] = i;
      else throw Error(Ce + n + ": " + i);
  if (n = "crypto", o && (this[n] = Ye[n]), (i = e[n]) !== void 0)
    if (i === !0 || i === !1 || i === 0 || i === 1)
      if (i)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[n] = !0;
        else
          throw Error(bt);
      else
        this[n] = !1;
    else
      throw Error(Ce + n + ": " + i);
  return this;
}
function ks(e) {
  return new this(e).cos();
}
function ys(e) {
  return new this(e).cosh();
}
function Dt(e) {
  var t, n, i;
  function o(s) {
    var a, l, u, r = this;
    if (!(r instanceof o)) return new o(s);
    if (r.constructor = o, rt(s)) {
      r.s = s.s, P ? !s.d || s.e > o.maxE ? (r.e = NaN, r.d = null) : s.e < o.minE ? (r.e = 0, r.d = [0]) : (r.e = s.e, r.d = s.d.slice()) : (r.e = s.e, r.d = s.d ? s.d.slice() : s.d);
      return;
    }
    if (u = typeof s, u === "number") {
      if (s === 0) {
        r.s = 1 / s < 0 ? -1 : 1, r.e = 0, r.d = [0];
        return;
      }
      if (s < 0 ? (s = -s, r.s = -1) : r.s = 1, s === ~~s && s < 1e7) {
        for (a = 0, l = s; l >= 10; l /= 10) a++;
        P ? a > o.maxE ? (r.e = NaN, r.d = null) : a < o.minE ? (r.e = 0, r.d = [0]) : (r.e = a, r.d = [s]) : (r.e = a, r.d = [s]);
        return;
      }
      if (s * 0 !== 0) {
        s || (r.s = NaN), r.e = NaN, r.d = null;
        return;
      }
      return Be(r, s.toString());
    }
    if (u === "string")
      return (l = s.charCodeAt(0)) === 45 ? (s = s.slice(1), r.s = -1) : (l === 43 && (s = s.slice(1)), r.s = 1), yt.test(s) ? Be(r, s) : as(r, s);
    if (u === "bigint")
      return s < 0 ? (s = -s, r.s = -1) : r.s = 1, Be(r, s.toString());
    throw Error(Ce + s);
  }
  if (o.prototype = p, o.ROUND_UP = 0, o.ROUND_DOWN = 1, o.ROUND_CEIL = 2, o.ROUND_FLOOR = 3, o.ROUND_HALF_UP = 4, o.ROUND_HALF_DOWN = 5, o.ROUND_HALF_EVEN = 6, o.ROUND_HALF_CEIL = 7, o.ROUND_HALF_FLOOR = 8, o.EUCLID = 9, o.config = o.set = bs, o.clone = Dt, o.isDecimal = rt, o.abs = rs, o.acos = us, o.acosh = cs, o.add = ds, o.asin = fs, o.asinh = ms, o.atan = ps, o.atanh = hs, o.atan2 = gs, o.cbrt = vs, o.ceil = ws, o.clamp = _s, o.cos = ks, o.cosh = ys, o.div = $s, o.exp = Cs, o.floor = Ns, o.hypot = Vs, o.ln = Es, o.log = Ds, o.log10 = Ts, o.log2 = Ss, o.max = As, o.min = Is, o.mod = Ps, o.mul = Ls, o.pow = Ms, o.random = Bs, o.round = Gs, o.sign = xs, o.sin = Os, o.sinh = Fs, o.sqrt = qs, o.sub = zs, o.sum = Rs, o.tan = Us, o.tanh = Zs, o.trunc = Ws, e === void 0 && (e = {}), e && e.defaults !== !0)
    for (i = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < i.length; ) e.hasOwnProperty(n = i[t++]) || (e[n] = this[n]);
  return o.config(e), o;
}
function $s(e, t) {
  return new this(e).div(t);
}
function Cs(e) {
  return new this(e).exp();
}
function Ns(e) {
  return N(e = new this(e), e.e + 1, 3);
}
function Vs() {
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
function rt(e) {
  return e instanceof Pe || e && e.toStringTag === kt || !1;
}
function Es(e) {
  return new this(e).ln();
}
function Ds(e, t) {
  return new this(e).log(t);
}
function Ss(e) {
  return new this(e).log(2);
}
function Ts(e) {
  return new this(e).log(10);
}
function As() {
  return Nt(this, arguments, -1);
}
function Is() {
  return Nt(this, arguments, 1);
}
function Ps(e, t) {
  return new this(e).mod(t);
}
function Ls(e, t) {
  return new this(e).mul(t);
}
function Ms(e, t) {
  return new this(e).pow(t);
}
function Bs(e) {
  var t, n, i, o, s = 0, a = new this(1), l = [];
  if (e === void 0 ? e = this.precision : le(e, 1, Ne), i = Math.ceil(e / T), this.crypto)
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(i)); s < i; )
        o = t[s], o >= 429e7 ? t[s] = crypto.getRandomValues(new Uint32Array(1))[0] : l[s++] = o % 1e7;
    else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(i *= 4); s < i; )
        o = t[s] + (t[s + 1] << 8) + (t[s + 2] << 16) + ((t[s + 3] & 127) << 24), o >= 214e7 ? crypto.randomBytes(4).copy(t, s) : (l.push(o % 1e7), s += 4);
      s = i / 4;
    } else
      throw Error(bt);
  else for (; s < i; ) l[s++] = Math.random() * 1e7 | 0;
  for (i = l[--s], e %= T, i && e && (o = te(10, T - e), l[s] = (i / o | 0) * o); l[s] === 0; s--) l.pop();
  if (s < 0)
    n = 0, l = [0];
  else {
    for (n = -1; l[0] === 0; n -= T) l.shift();
    for (i = 1, o = l[0]; o >= 10; o /= 10) i++;
    i < T && (n -= T - i);
  }
  return a.e = n, a.d = l, a;
}
function Gs(e) {
  return N(e = new this(e), e.e + 1, this.rounding);
}
function xs(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function Os(e) {
  return new this(e).sin();
}
function Fs(e) {
  return new this(e).sinh();
}
function qs(e) {
  return new this(e).sqrt();
}
function zs(e, t) {
  return new this(e).sub(t);
}
function Rs() {
  var e = 0, t = arguments, n = new this(t[e]);
  for (P = !1; n.s && ++e < t.length; ) n = n.plus(t[e]);
  return P = !0, N(n, this.precision, this.rounding);
}
function Us(e) {
  return new this(e).tan();
}
function Zs(e) {
  return new this(e).tanh();
}
function Ws(e) {
  return N(e = new this(e), e.e + 1, 1);
}
p[Symbol.for("nodejs.util.inspect.custom")] = p.toString;
p[Symbol.toStringTag] = "Decimal";
var Pe = p.constructor = Dt(Ye);
xe = new Pe(xe);
Oe = new Pe(Oe);
const Hs = (e) => e == null ? !0 : Number(e) >= 0 && new Pe(Number(e)).modulo(0.01).toNumber() === 0, Ks = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : F("rules.positive_integer"), Ys = (e = 240) => (t) => (t || "").length <= e || F("rules.max_length", { limit: e }), js = (e) => (t) => !((t || "").length > 0 && (t || "").length < e) || F("rules.min_length", { limit: e }), Xs = (e = Number.MAX_SAFE_INTEGER) => (t) => Number(t) <= e || F("rules.max_value", { limit: e }), Js = (e = 0, t) => (n) => Number(n) >= e || t || F("rules.min_value", { limit: e }), Qs = (e) => {
  const t = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const n = e.startsWith("https://") ? e : "https://" + e;
    return t.test(n) || F("rules.url");
  }
  return !e || F("rules.required");
}, eo = (e) => {
  const t = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? t.test(e) : !e;
}, to = (e) => !!e || F("rules.required"), no = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || F("rules.email"), io = (e) => {
  const t = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? t.test(e) : !e;
}, so = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || F("rules.password"), oo = (e) => (t) => {
  const n = e.indexOf(t);
  return !e.some((i, o) => i === t && o !== n);
}, ao = (e) => (t) => (t == null ? void 0 : t.length) >= e || F("rules.array_min_length", { limit: e }), St = Y({
  data() {
    return {
      rules: {
        arrayMinLength: ao,
        domain: eo,
        email: no,
        emailName: io,
        maxlength: Ys,
        maxTwoDecimal: Hs,
        maxValue: Xs,
        minlength: js,
        minValue: Js,
        password: so,
        positiveInteger: Ks,
        required: to,
        unique: oo,
        url: Qs
      }
    };
  }
}), lo = Y({
  name: "GsInput",
  mixins: [St],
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
function ro(e, t, n, i, o, s) {
  return h(), K(ct, re({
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
  }), ze({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: M(() => [
        j(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const Tt = /* @__PURE__ */ Q(lo, [["render", ro], ["__scopeId", "data-v-7750213e"]]), uo = /* @__PURE__ */ Y({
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
    const n = e, i = t, o = Z(!1), s = Z(null), a = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), l = A(() => {
      const c = n.modelValue ? [].concat(n.modelValue) : [];
      if (!c.length) return "";
      const d = a.format(new Date(c[0]));
      return !n.range || c.length < 2 ? d : `${d} - ${a.format(new Date(c[c.length - 1]))}`;
    });
    function u(c) {
      o.value = c, s.value = null;
    }
    function r(c) {
      if (Array.isArray(c) && c.length < 2) {
        s.value = c;
        return;
      }
      i("update:modelValue", c), u(!1);
    }
    return (c, d) => (h(), K(ut, {
      "model-value": o.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": u
    }, {
      activator: M(({ props: f }) => [
        q(ct, re({ ...c.$attrs, ...f }, {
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
      default: M(() => [
        q(vt, {
          "model-value": s.value ?? e.modelValue,
          range: e.range,
          min: e.min,
          max: e.max,
          "allowed-dates": e.allowedDates,
          "onUpdate:modelValue": r
        }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
      ]),
      _: 1
    }, 8, ["model-value"]));
  }
}), co = { class: "gs-action-button__label" }, fo = { class: "gs-action-button__item-content" }, mo = { class: "gs-action-button__item-text" }, po = { class: "gs-action-button__item-title" }, ho = { class: "gs-action-button__item-description" }, go = /* @__PURE__ */ Y({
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
    var a;
    const n = e, i = t, o = (a = Rt()) == null ? void 0 : a.appContext.config.globalProperties.$router;
    function s(l, u) {
      l.to && o && o.push(l.to), i("select", l, u);
    }
    return (l, u) => (h(), K(I(tt), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: M(({ props: r }) => [
        q(I(en), re(r, {
          class: ["gs-action-button", { "gs-action-button--full-width": n.fullWidth }],
          style: n.width ? { width: n.width } : void 0,
          disabled: n.disabled
        }), {
          prepend: M(() => [
            q(I(me), { size: "20" }, {
              default: M(() => [...u[0] || (u[0] = [
                ae("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: M(() => [
            q(I(me), { size: "20" }, {
              default: M(() => [...u[1] || (u[1] = [
                ae("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: M(() => [
            S("span", co, O(n.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: M(() => [
        q(I(Jt), {
          class: "gs-action-button__menu",
          style: de(
            n.width ? { width: n.width } : n.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: M(() => [
            (h(!0), b(oe, null, fe(n.items, (r, c) => (h(), K(I(Qt), {
              key: c,
              class: "gs-action-button__item",
              onClick: (d) => s(r, c)
            }, {
              default: M(() => [
                S("div", fo, [
                  q(I(me), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: M(() => [
                      ae(O(r.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  S("div", mo, [
                    S("span", po, O(r.title), 1),
                    S("span", ho, O(r.text), 1)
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
}), vo = /* @__PURE__ */ Q(go, [["__scopeId", "data-v-b5e0b226"]]), wo = ["aria-disabled", "aria-label", "tabindex"], _o = /* @__PURE__ */ Y({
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
    const n = e, i = t, o = A(() => [
      "gs-action-card",
      `gs-action-card--${n.variant}`,
      {
        "gs-action-card--danger": n.tone === "danger",
        "gs-action-card--disabled": n.disabled,
        "gs-action-card--full-width": n.fullWidth,
        "gs-action-card--selected": n.selected
      }
    ]), s = (c) => {
      n.disabled || i("click", c);
    };
    let a = !1;
    const l = (c) => {
      c.key === "Enter" ? (c.preventDefault(), c.currentTarget.click()) : c.key === " " && (c.preventDefault(), a = !0);
    }, u = (c) => {
      c.key !== " " || !a || (a = !1, c.currentTarget.click());
    }, r = () => a = !1;
    return (c, d) => (h(), b("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: J(o.value),
      style: de({
        padding: e.padding,
        width: e.width,
        height: e.height
      }),
      tabindex: e.disabled ? -1 : 0,
      role: "button",
      onClick: s,
      onKeydown: we(l, ["self"]),
      onKeyup: we(u, ["self"]),
      onBlur: r
    }, [
      j(c.$slots, "default", {}, void 0, !0)
    ], 46, wo));
  }
}), Je = /* @__PURE__ */ Q(_o, [["__scopeId", "data-v-be8d1693"]]), bo = { class: "gs-tooltip" }, ko = { class: "gs-tooltip__popup" }, yo = 'button, a[href], input, label, [role="button"], [role="radio"], [role="checkbox"], [role="switch"]', $o = /* @__PURE__ */ Y({
  __name: "GsTooltip",
  props: {
    text: {},
    variant: {},
    placement: {},
    iconSize: {}
  },
  setup(e) {
    const t = e, n = A(
      () => t.variant === "light" ? "gs-tooltip--light" : "gs-tooltip--dark"
    ), i = A(() => t.placement || "top"), o = Z(!1);
    let s = "";
    const a = (u) => s = u.pointerType, l = ({
      onMouseenter: u,
      ...r
    }) => re(r, {
      onPointerenter: a,
      onPointerdown: a,
      // A browser sends a `mouseenter` for a tap too. Vuetify ignores it only where the event has
      // `sourceCapabilities`, which Safari and Firefox do not, so the tap would open the tooltip there.
      onMouseenter: (c) => {
        s !== "touch" && (u == null || u(c));
      },
      onClick: (c) => {
        const d = s === "touch" || s === "pen";
        s = "";
        const f = c.target instanceof Element ? c.target : c.currentTarget;
        d && !(f != null && f.closest(yo)) && (o.value = !o.value);
      }
    });
    return (u, r) => (h(), b("div", bo, [
      q(un, {
        "model-value": o.value,
        class: J([n.value]),
        interactive: !0,
        location: i.value,
        "open-on-click": !u.$slots.activator,
        "close-delay": "100",
        height: "auto",
        "max-width": "250px",
        "open-delay": "100",
        width: "auto",
        "z-index": "2",
        "onUpdate:modelValue": r[0] || (r[0] = (c) => o.value = c)
      }, {
        activator: M(({ props: c }) => [
          u.$slots.activator ? j(u.$slots, "activator", {
            props: l(c)
          }, void 0, !0, 0) : (h(), b("div", re({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, c), [
            q(nt, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: M(() => [
          S("div", ko, O(t.text), 1)
        ]),
        _: 3
      }, 8, ["model-value", "class", "location", "open-on-click"])
    ]));
  }
}), At = /* @__PURE__ */ Q($o, [["__scopeId", "data-v-dd666b57"]]), Co = { class: "gs-overflow-menu-root" }, No = ["aria-label"], Vo = ["aria-label"], Eo = {
  key: 0,
  class: "gs-overflow-menu__divider",
  role: "separator"
}, Do = ["data-key", "aria-label", "onClick"], So = { class: "gs-overflow-menu__text" }, To = { class: "gs-overflow-menu__label" }, Ao = {
  key: 0,
  class: "gs-overflow-menu__description"
}, Io = {
  key: 0,
  class: "gs-overflow-menu__status",
  role: "status",
  "aria-live": "polite"
}, Po = /* @__PURE__ */ Y({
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
    const n = e, i = t, { results: o, copy: s } = ft(), a = Qe(), l = Z(!1), u = Z(null), r = () => {
      var v, _;
      return (_ = (v = u.value) == null ? void 0 : v.activatorEl) == null ? void 0 : _.focus({ preventScroll: !0 });
    }, c = Z(null), d = Z("");
    let f, g = !1;
    const E = A(
      () => n.items.map((v, _) => {
        var y;
        return {
          item: v,
          divider: !!v.danger && _ > 0 && !((y = n.items[_ - 1]) != null && y.danger)
        };
      })
    ), k = () => {
      var v;
      return Array.from(((v = c.value) == null ? void 0 : v.querySelectorAll('[role="menuitem"]')) ?? []);
    };
    function V() {
      var _;
      const v = document.activeElement;
      return !v || v === document.body || !v.isConnected || !!((_ = c.value) != null && _.contains(v));
    }
    let D = !1;
    function G(v) {
      v.key === "Escape" && (D = !0);
    }
    const m = () => window.addEventListener("keydown", G, !0), w = () => window.removeEventListener("keydown", G, !0);
    function $(v) {
      var B;
      if (l.value = v, v) {
        m(), setTimeout(
          () => setTimeout(() => {
            var pe;
            l.value && !g && ((pe = k()[0]) == null || pe.focus());
          })
        );
        return;
      }
      w();
      const _ = D;
      D = !1;
      const y = document.activeElement;
      (_ ? V() : y && ((B = c.value) != null && B.contains(y))) && r();
    }
    function x(v) {
      var pe;
      const _ = k();
      if (!_.length) return;
      const y = _.indexOf(document.activeElement);
      let B;
      switch (v.key) {
        case "ArrowDown":
          B = (y + 1) % _.length;
          break;
        case "ArrowUp":
          B = (y - 1 + _.length) % _.length;
          break;
        case "Home":
          B = 0;
          break;
        case "End":
          B = _.length - 1;
          break;
        default:
          return;
      }
      v.preventDefault(), (pe = _[B]) == null || pe.focus();
    }
    function R(v) {
      d.value = v, clearTimeout(f), f = setTimeout(() => d.value = "", dt);
    }
    async function H(v) {
      const _ = await s(v.key, v.copyText ?? "");
      _ && (_.result === "copied" ? (R(F("copied")), i("copied", v.key)) : (R(F("copy_failed")), i("copy-error", v.key, _.reason)));
    }
    function ie(v, _) {
      if (_.copyText !== void 0) {
        v.stopPropagation(), H(_);
        return;
      }
      l.value = !1, i("select", _.key), Ve(() => {
        V() && r();
      });
    }
    const ue = (v) => {
      const _ = o.value[v.key];
      return _ === "copied" ? F("copied") : _ === "failed" ? F("copy_failed") : v.label;
    }, ee = (v) => v.description ? `${v.label} ${v.description}` : v.label, L = (v) => {
      const _ = o.value[v.key];
      return _ === "copied" ? "mdi-check" : _ === "failed" ? "mdi-alert-circle-outline" : v.icon;
    };
    return qe(() => {
      g = !0, w(), clearTimeout(f);
    }), (v, _) => (h(), b("div", Co, [
      q(I(tt), {
        ref_key: "menu",
        ref: u,
        "model-value": l.value,
        location: "bottom end",
        offset: 6,
        "onUpdate:modelValue": $
      }, {
        activator: M(({ props: y }) => [
          S("button", re({ type: "button" }, re(y, I(a)), {
            class: [
              "gs-overflow-menu__button",
              `gs-overflow-menu__button--${e.variant}`,
              { "gs-overflow-menu__button--open": l.value }
            ],
            "aria-label": e.label
          }), [
            q(I(me), {
              icon: "mdi-dots-vertical",
              size: "22",
              "aria-hidden": "true"
            })
          ], 16, No)
        ]),
        default: M(() => [
          S("div", {
            ref_key: "panel",
            ref: c,
            class: "gs-overflow-menu",
            role: "menu",
            "aria-label": e.label,
            onKeydown: x
          }, [
            (h(!0), b(oe, null, fe(E.value, ({ item: y, divider: B }) => (h(), b(oe, {
              key: y.key
            }, [
              B ? (h(), b("div", Eo)) : z("", !0),
              S("button", {
                type: "button",
                role: "menuitem",
                tabindex: "-1",
                "data-key": y.key,
                "aria-label": ee(y),
                class: J([
                  "gs-overflow-menu__item",
                  {
                    "gs-overflow-menu__item--danger": y.danger,
                    [`gs-overflow-menu__item--${I(o)[y.key]}`]: I(o)[y.key]
                  }
                ]),
                onClick: (pe) => ie(pe, y)
              }, [
                L(y) ? (h(), K(I(me), {
                  key: 0,
                  icon: L(y),
                  size: "18",
                  class: "gs-overflow-menu__icon",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : z("", !0),
                S("span", So, [
                  S("span", To, O(ue(y)), 1),
                  y.description ? (h(), b("span", Ao, O(y.description), 1)) : z("", !0)
                ])
              ], 10, Do)
            ], 64))), 128))
          ], 40, Vo)
        ]),
        _: 1
      }, 8, ["model-value"]),
      l.value || d.value ? (h(), b("span", Io, O(d.value), 1)) : z("", !0)
    ]));
  }
}), Lo = /* @__PURE__ */ Q(Po, [["__scopeId", "data-v-db772548"]]), Mo = {
  key: 0,
  class: "gs-list-item__icon",
  "aria-hidden": "true"
}, Bo = { class: "gs-list-item__content" }, Go = { class: "gs-list-item__heading" }, xo = { class: "gs-list-item__title" }, Oo = /* @__PURE__ */ Y({
  name: "GsListItem",
  __name: "GsListItem",
  props: {
    title: { default: void 0 },
    icon: { default: void 0 },
    interactive: { type: Boolean, default: !1 }
  },
  setup(e) {
    return (t, n) => {
      var i, o, s, a, l, u, r, c;
      return h(), b("div", {
        class: J(["gs-list-item", { "gs-list-item--interactive": e.interactive }])
      }, [
        q(I(ye), {
          nodes: (o = (i = t.$slots).leading) == null ? void 0 : o.call(i),
          class: "gs-list-item__leading"
        }, {
          default: M(() => [
            e.icon ? (h(), b("span", Mo, [
              q(I(me), {
                icon: e.icon,
                size: "22"
              }, null, 8, ["icon"])
            ])) : z("", !0)
          ]),
          _: 1
        }, 8, ["nodes"]),
        S("div", Bo, [
          S("div", Go, [
            S("span", xo, [
              j(t.$slots, "title", {}, () => [
                ae(O(e.title), 1)
              ], !0)
            ]),
            q(I(ye), {
              nodes: (a = (s = t.$slots).tag) == null ? void 0 : a.call(s),
              class: "gs-list-item__tag"
            }, null, 8, ["nodes"])
          ]),
          q(I(ye), {
            nodes: (u = (l = t.$slots).default) == null ? void 0 : u.call(l),
            class: "gs-list-item__meta"
          }, null, 8, ["nodes"])
        ]),
        q(I(ye), {
          nodes: (c = (r = t.$slots).trailing) == null ? void 0 : c.call(r),
          class: "gs-list-item__trailing"
        }, null, 8, ["nodes"])
      ], 2);
    };
  }
}), Fo = /* @__PURE__ */ Q(Oo, [["__scopeId", "data-v-2a89e932"]]), qo = { class: "gs-preset-input" }, zo = { class: "gs-preset-input__card-content" }, Ro = { class: "gs-preset-input__card-label" }, Uo = { class: "gs-preset-input__card-value" }, Zo = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, Wo = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, Ho = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, Ko = /* @__PURE__ */ Y({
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
    const n = e, i = A(() => n.presets.findIndex((V) => V.value === n.modelValue)), o = Z(!1), s = Z(null), a = Z(-1), l = A(() => a.value !== -1 ? a.value : o.value ? n.presets.length : Math.max(i.value, 0)), u = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }, r = () => {
      var V;
      return Array.from(((V = s.value) == null ? void 0 : V.querySelectorAll(':scope > [role="radio"]')) ?? []);
    };
    function c(V) {
      a.value = r().findIndex((D) => D.contains(V.target));
    }
    function d(V) {
      const D = u[V.key], G = r(), m = G.indexOf(V.target);
      !D || m === -1 || (V.preventDefault(), G[(m + D + G.length) % G.length].focus());
    }
    et(() => {
      o.value = n.modelValue ? i.value === -1 : !1;
    });
    const f = t;
    function g(V) {
      const D = typeof V == "number" ? V : Number(V);
      f("update:model-value", D);
    }
    function E(V) {
      o.value = !1, f("update:model-value", n.presets[V].value);
    }
    function k() {
      o.value = !0, f("update:model-value", 0);
    }
    return (V, D) => (h(), b("div", qo, [
      S("div", {
        ref_key: "cards",
        ref: s,
        class: "gs-preset-input__cards",
        role: "radiogroup",
        onFocusin: c,
        onFocusout: D[0] || (D[0] = (G) => a.value = -1),
        onKeydown: d
      }, [
        (h(!0), b(oe, null, fe(n.presets, (G, m) => (h(), K(Je, {
          key: G.value,
          "aria-checked": i.value === m && !o.value,
          "aria-label": G.label,
          selected: i.value === m && !o.value,
          tabindex: l.value === m ? 0 : -1,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (w) => E(m)
        }, {
          default: M(() => [
            S("div", zo, [
              S("div", Ro, [
                ae(O(G.label) + " ", 1),
                G.info ? (h(), K(At, {
                  key: 0,
                  text: G.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : z("", !0)
              ]),
              S("div", Uo, O(n.prefix || "") + O(G.value) + O(n.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-checked", "aria-label", "selected", "tabindex", "onClick"]))), 128)),
        q(Je, {
          "aria-checked": o.value,
          "aria-label": I(F)("set_your_own"),
          selected: o.value,
          tabindex: l.value === n.presets.length ? 0 : -1,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          role: "radio",
          onClick: k
        }, {
          default: M(() => [
            S("div", Zo, [
              S("div", Wo, O(I(F)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-checked", "aria-label", "selected", "tabindex"])
      ], 544),
      o.value ? (h(), b("div", Ho, [
        q(Tt, {
          "hide-details": n.inputHideDetails ?? !1,
          label: n.inputLabel || "",
          "model-value": n.modelValue,
          placeholder: n.inputPlaceholder,
          rules: n.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": g
        }, ze({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: M(() => [
              S("strong", null, O(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : z("", !0)
    ]));
  }
}), Yo = /* @__PURE__ */ Q(Ko, [["__scopeId", "data-v-4b8d689e"]]), jo = {
  key: 0,
  class: "simple-table__loading"
}, Xo = { class: "simple-table__header" }, Jo = ["aria-hidden"], Qo = {
  key: 2,
  class: "simple-table__empty"
}, ea = /* @__PURE__ */ Y({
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
    const n = e, i = t, o = A(() => ({
      "--simple-table-min-height": n.minHeight
    })), s = (a) => {
      n.rowsClickable && i("row-click", a);
    };
    return (a, l) => (h(), b("div", {
      class: J(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: de(o.value)
    }, [
      e.loading ? (h(), b("div", jo, [
        (h(!0), b(oe, null, fe(e.skeletonRowCount, (u) => (h(), K(cn, {
          key: u,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (h(), b(oe, { key: 1 }, [
        S("div", Xo, [
          (h(!0), b(oe, null, fe(e.columns, (u) => (h(), b("span", {
            key: u.id,
            "aria-hidden": u.ariaHidden || void 0
          }, O(u.label), 9, Jo))), 128))
        ]),
        (h(!0), b(oe, null, fe(e.items, (u) => (h(), K(Ie(e.rowsClickable ? "button" : "div"), re({
          key: u.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (r) => s(u)
        }), {
          default: M(() => [
            j(a.$slots, "row", { item: u })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (h(), b("div", Qo, [
        j(a.$slots, "empty")
      ]))
    ], 6));
  }
}), ta = {
  key: 1,
  class: "gs-layout-card__description"
}, na = {
  key: 0,
  class: "gs-layout-card__actions"
}, ia = {
  key: 1,
  class: "gs-layout-card__body"
}, sa = {
  key: 2,
  class: "gs-layout-card__footer"
}, oa = /* @__PURE__ */ Y({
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
    const t = e, n = Qe(), i = Ut(), o = A(() => [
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
    ]), s = A(() => {
      const a = { ...n };
      return delete a.class, a;
    });
    return (a, l) => (h(), b("section", re({ class: o.value }, s.value), [
      e.title || e.description || a.$slots.header || a.$slots.actions ? (h(), b("header", {
        key: 0,
        class: J([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": a.$slots.actions }
        ])
      }, [
        j(a.$slots, "header", {}, () => [
          S("div", {
            class: J([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (h(), K(Ie(e.titleTag), {
              key: 0,
              class: J(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: M(() => [
                ae(O(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : z("", !0),
            e.description ? (h(), b("p", ta, O(e.description), 1)) : z("", !0)
          ], 2)
        ], !0),
        a.$slots.actions ? (h(), b("div", na, [
          j(a.$slots, "actions", {}, void 0, !0)
        ])) : z("", !0)
      ], 2)) : z("", !0),
      a.$slots.default ? (h(), b("div", ia, [
        j(a.$slots, "default", {}, void 0, !0)
      ])) : z("", !0),
      a.$slots.footer ? (h(), b("div", sa, [
        j(a.$slots, "footer", {}, void 0, !0)
      ])) : z("", !0)
    ], 16));
  }
}), aa = /* @__PURE__ */ Q(oa, [["__scopeId", "data-v-184a34e0"]]), la = {
  GsButton: kn,
  GsAlertBar: wn,
  GsFilter: qi,
  GsMediaCard: vi,
  GsAmountPicker: ui,
  GsSideSheet: Vi,
  GsEmptyState: Ti,
  GsCopyButton: mt,
  GsCodeBlock: Wn,
  GsColorPicker: jn,
  GsTabs: Wi,
  GsTag: Yi,
  GsSelect: Xi,
  GsDivider: Qi,
  GsInput: Tt,
  GsDateInput: uo,
  RulesMixin: St,
  GsActionButton: vo,
  GsActionCard: Je,
  GsTooltip: At,
  GsOverflowMenu: Lo,
  GsListItem: Fo,
  GsPresetInput: Yo,
  GsSimpleTable: ea,
  GsLayoutCard: aa
}, ka = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  // It installs no plugin: the app brings its own Vuetify.
  install(e) {
    for (const [t, n] of Object.entries(la))
      e.component(t, n);
  }
};
export {
  vo as GsActionButton,
  Je as GsActionCard,
  wn as GsAlertBar,
  ui as GsAmountPicker,
  kn as GsButton,
  Wn as GsCodeBlock,
  jn as GsColorPicker,
  mt as GsCopyButton,
  uo as GsDateInput,
  Qi as GsDivider,
  Ti as GsEmptyState,
  qi as GsFilter,
  Tt as GsInput,
  aa as GsLayoutCard,
  Fo as GsListItem,
  vi as GsMediaCard,
  Lo as GsOverflowMenu,
  Yo as GsPresetInput,
  Xi as GsSelect,
  Vi as GsSideSheet,
  ea as GsSimpleTable,
  Wi as GsTabs,
  Yi as GsTag,
  At as GsTooltip,
  St as RulesMixin,
  ka as default
};
