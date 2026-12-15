import { defineComponent as O, computed as y, openBlock as l, createElementBlock as c, normalizeClass as R, createElementVNode as _, createVNode as G, unref as w, createCommentVNode as A, withDirectives as Ue, createBlock as M, resolveDynamicComponent as me, normalizeStyle as Q, withCtx as C, createTextVNode as Z, toDisplayString as D, renderSlot as N, ref as L, onBeforeUnmount as ve, Fragment as j, renderList as ee, mergeProps as X, withKeys as ue, withModifiers as oe, createSlots as ge, watch as ie, nextTick as de, h as Re, Comment as We, Text as Ke, useId as Ye, useAttrs as ye, onMounted as ke, normalizeProps as qe, guardReactiveProps as He, getCurrentInstance as je, useSlots as Ze } from "vue";
import { VIcon as te, VProgressCircular as Xe, VMenu as we, VCard as Je, VCardText as Qe, VColorPicker as et, VTextField as tt, VInput as at, VDialog as lt, VList as st, VListItem as ot, VBtn as nt } from "vuetify/components";
import { Ripple as it } from "vuetify/directives";
import { VBtn as fe } from "vuetify/components/VBtn";
import { VDatePickerMonths as rt, VDatePickerYears as dt, VDatePickerMonth as ut } from "vuetify/components/VDatePicker";
import { VSpacer as ct } from "vuetify/components/VGrid";
import { VSheet as mt } from "vuetify/components/VSheet";
import { VIcon as $e } from "vuetify/components/VIcon";
import { VMenu as xe } from "vuetify/components/VMenu";
import { VSelect as ft } from "vuetify/components/VSelect";
import { VTextField as De } from "vuetify/components/VTextField";
import { VTooltip as pt } from "vuetify/components/VTooltip";
import { VSkeletonLoader as vt } from "vuetify/components/VSkeletonLoader";
const gt = { class: "d-flex" }, ht = { class: "gs-alert-bar__content" }, bt = { class: "gs-alert-bar__icon" }, _t = { class: "d-flex flex-column" }, yt = ["innerHTML"], kt = ["innerHTML"], wt = /* @__PURE__ */ O({
  __name: "GsAlertBar",
  props: {
    type: { default: "info" },
    title: {},
    message: {},
    fullWidth: { type: Boolean }
  },
  setup(e) {
    const a = e, t = y(() => [
      "gs-alert-bar",
      `gs-${a.type}`,
      {
        "full-width": a.fullWidth
      }
    ]);
    return (i, d) => (l(), c("div", {
      class: R(t.value),
      role: "alert"
    }, [
      _("div", gt, [
        _("div", ht, [
          _("div", bt, [
            G(w(te), {
              class: "icon me-3",
              icon: "mdi-information-outline",
              size: "16"
            })
          ]),
          _("div", _t, [
            e.title ? (l(), c("span", {
              key: 0,
              class: "title",
              innerHTML: e.title
            }, null, 8, yt)) : A("", !0),
            _("span", {
              class: "message",
              innerHTML: e.message
            }, null, 8, kt)
          ])
        ])
      ])
    ], 2));
  }
}), W = (e, a) => {
  const t = e.__vccOpts || e;
  for (const [i, d] of a)
    t[i] = d;
  return t;
}, $t = /* @__PURE__ */ W(wt, [["__scopeId", "data-v-5fb92636"]]), Vt = {
  key: 1,
  class: "text"
}, Ct = /* @__PURE__ */ O({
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
    const a = e, t = y(() => a.href ? "a" : a.tag || "button"), i = y(
      () => t.value === "a" ? !1 : { class: "ripple-effect" }
    ), d = y(() => [
      "gs-button",
      `gs-${a.type}`,
      a.size,
      {
        "full-width": a.fullWidth,
        "is-loading": a.loading,
        "with-icon": a.icon
      }
    ]), o = y(() => {
      switch (a.size) {
        case "small":
          return 20;
        case "large":
          return 32;
        default:
          return 26;
      }
    });
    return (n, g) => Ue((l(), M(me(t.value), {
      class: R(d.value),
      disabled: a.disabled || a.loading,
      href: a.href,
      style: Q({ width: e.width + "px" }),
      target: a.target,
      type: "button"
    }, {
      default: C(() => [
        a.icon && !a.loading ? (l(), M(w(te), {
          key: 0,
          class: "icon"
        }, {
          default: C(() => [
            Z(D(a.icon), 1)
          ]),
          _: 1
        })) : A("", !0),
        n.$slots.default ? (l(), c("span", Vt, [
          N(n.$slots, "default", {}, void 0, !0)
        ])) : A("", !0),
        a.loading ? (l(), M(w(Xe), {
          key: 2,
          size: o.value,
          class: "loader",
          color: "gray",
          indeterminate: ""
        }, null, 8, ["size"])) : A("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "href", "style", "target"])), [
      [it, i.value]
    ]);
  }
}), xt = /* @__PURE__ */ W(Ct, [["__scopeId", "data-v-c9c252f8"]]), Dt = "Set your own", Tt = "Other", St = "Amount", Gt = "Pick an amount", At = "Close", It = "Enter a number, with a point for decimals", Et = "Copy", Pt = "Copied", Bt = "Copy failed", zt = "Select a color", Lt = "Color picker", Mt = "Color picker for {label}", Ot = "Open color picker. Current color: {color}", Ft = "Open color picker. No color selected", Nt = "Clear color selection", Ut = {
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
  set_your_own: Dt,
  amount_picker_other: Tt,
  amount_picker_amount: St,
  amount_picker_empty: Gt,
  close: At,
  amount_picker_unreadable: It,
  copy: Et,
  copied: Pt,
  copy_failed: Bt,
  select_a_color: zt,
  color_picker: Lt,
  color_picker_for: Mt,
  color_picker_open: Ot,
  color_picker_open_empty: Ft,
  clear_color: Nt
}, S = (e, a = {}) => Ut[e].replace(/\{(\w+)\}/g, (t, i) => String(a[i] ?? t)), Te = 2e3;
function Se() {
  const e = L({}), a = /* @__PURE__ */ new Map();
  let t = !1;
  function i(o, n) {
    e.value = { ...e.value, [o]: n }, clearTimeout(a.get(o)), a.set(
      o,
      setTimeout(() => {
        e.value = Object.fromEntries(
          Object.entries(e.value).filter(([g]) => g !== o)
        ), a.delete(o);
      }, Te)
    );
  }
  async function d(o, n) {
    var g;
    try {
      if (!((g = navigator.clipboard) != null && g.writeText)) throw new Error("Clipboard API is not available");
      await navigator.clipboard.writeText(n);
    } catch (p) {
      return t ? null : (i(o, "failed"), { result: "failed", reason: p });
    }
    return t ? null : (i(o, "copied"), { result: "copied" });
  }
  return ve(() => {
    t = !0;
    for (const o of a.values()) clearTimeout(o);
  }), { results: e, copy: d };
}
const Rt = ["disabled", "aria-label"], Wt = {
  key: 0,
  class: "gs-copy-button__label"
}, Kt = {
  class: "gs-copy-button__status",
  role: "status",
  "aria-live": "polite"
}, Yt = /* @__PURE__ */ O({
  __name: "GsCopyButton",
  props: {
    text: {},
    label: {},
    size: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["copied", "error"],
  setup(e, { emit: a }) {
    const t = e, i = a, { results: d, copy: o } = Se(), n = y(() => d.value.text ?? "idle"), g = y(() => t.disabled || t.text === ""), p = y(() => !t.label), V = y(() => ({
      idle: t.label || S("copy"),
      copied: S("copied"),
      failed: S("copy_failed")
    })), r = y(
      () => ({ idle: "mdi-content-copy", copied: "mdi-check", failed: "mdi-alert-circle-outline" })[n.value]
    );
    async function k() {
      if (g.value) return;
      const h = await o("text", t.text);
      (h == null ? void 0 : h.result) === "copied" ? i("copied") : h && i("error", h.reason);
    }
    return (h, I) => (l(), c("button", {
      type: "button",
      class: R([
        "gs-copy-button",
        t.size && `gs-copy-button--${t.size}`,
        `gs-copy-button--${n.value}`,
        { "gs-copy-button--icon-only": p.value }
      ]),
      disabled: g.value,
      "aria-label": p.value ? w(S)("copy") : void 0,
      onClick: k
    }, [
      G(w(te), {
        class: "gs-copy-button__icon",
        "aria-hidden": "true"
      }, {
        default: C(() => [
          Z(D(r.value), 1)
        ]),
        _: 1
      }),
      p.value ? A("", !0) : (l(), c("span", Wt, [
        (l(!0), c(j, null, ee(V.value, (Y, q) => (l(), c("span", {
          key: q,
          class: R([
            "gs-copy-button__label-text",
            { "gs-copy-button__label-text--current": q === n.value }
          ])
        }, D(Y), 3))), 128))
      ])),
      _("span", Kt, D(n.value === "idle" ? "" : V.value[n.value]), 1)
    ], 10, Rt));
  }
}), Ge = /* @__PURE__ */ W(Yt, [["__scopeId", "data-v-ccd238d3"]]), qt = { class: "gs-code-block__header" }, Ht = {
  key: 0,
  class: "gs-code-block__title"
}, jt = { class: "gs-code-block__pre" }, Zt = /* @__PURE__ */ O({
  __name: "GsCodeBlock",
  props: {
    code: {},
    title: {},
    variant: { default: "dark" }
  },
  emits: ["copied", "error"],
  setup(e) {
    const a = e;
    return (t, i) => (l(), c("div", {
      class: R(["gs-code-block", `gs-code-block--${a.variant}`])
    }, [
      _("div", qt, [
        a.title ? (l(), c("span", Ht, D(a.title), 1)) : A("", !0),
        G(Ge, {
          class: "gs-code-block__copy",
          text: a.code,
          label: w(S)("copy"),
          size: "small",
          onCopied: i[0] || (i[0] = (d) => t.$emit("copied")),
          onError: i[1] || (i[1] = (d) => t.$emit("error", d))
        }, null, 8, ["text", "label"])
      ]),
      _("pre", jt, [
        _("code", null, D(a.code), 1)
      ])
    ], 2));
  }
}), Xt = /* @__PURE__ */ W(Zt, [["__scopeId", "data-v-70fc0fa0"]]), Jt = ["aria-disabled", "aria-label", "tabindex", "onKeydown"], Qt = {
  key: 0,
  class: "gs-color-picker-label"
}, ea = /* @__PURE__ */ O({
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
  setup(e, { emit: a }) {
    const t = e, i = a, d = y(() => t.placeholder ?? S("select_a_color")), o = y(
      () => {
        var k;
        return (k = t.colorModes) != null && k.length ? t.colorModes : ["hex"];
      }
    ), n = y(
      () => t.modelValue ? S("color_picker_open", { color: t.modelValue }) : S("color_picker_open_empty")
    ), g = y(
      () => t.label ? S("color_picker_for", { label: t.label }) : S("color_picker")
    ), p = L(!1);
    function V() {
      t.disabled || (p.value = !0);
    }
    function r(k) {
      var h;
      i("update:modelValue", ""), (h = k.currentTarget.closest(".gs-color-picker")) == null || h.focus();
    }
    return (k, h) => (l(), M(w(we), {
      modelValue: p.value,
      "onUpdate:modelValue": h[3] || (h[3] = (I) => p.value = I),
      "close-on-content-click": !1,
      disabled: e.disabled,
      "close-on-back": "",
      location: "top",
      "min-width": "0px",
      offset: "15"
    }, {
      activator: C(({ props: I }) => [
        _("div", X({
          "aria-disabled": e.disabled || void 0,
          "aria-label": n.value,
          class: ["gs-color-picker", { "gs-color-picker-disabled": e.disabled }],
          tabindex: e.disabled ? -1 : 0,
          role: "button"
        }, I, {
          onClick: h[1] || (h[1] = oe(() => {
          }, ["stop"])),
          onKeydown: [
            ue(oe(V, ["prevent"]), ["enter"]),
            ue(oe(V, ["prevent"]), ["space"])
          ]
        }), [
          e.label ? (l(), c("label", Qt, D(e.label), 1)) : A("", !0),
          G(w(tt), {
            "aria-label": e.label || d.value,
            disabled: e.disabled,
            "model-value": e.modelValue,
            placeholder: d.value,
            flat: "",
            readonly: "",
            tabindex: "-1",
            variant: "outlined",
            "onUpdate:modelValue": h[0] || (h[0] = (Y) => i("update:modelValue", Y))
          }, ge({
            prepend: C(() => [
              _("div", {
                style: Q({ backgroundColor: e.modelValue || "#FFFFFF" }),
                class: "gs-color-picker-swatch"
              }, null, 4)
            ]),
            _: 2
          }, [
            e.clearable && e.modelValue && !e.disabled ? {
              name: "append",
              fn: C(() => [
                G(w(te), {
                  "aria-label": w(S)("clear_color"),
                  icon: "mdi-close",
                  role: "button",
                  size: "small",
                  tabindex: "0",
                  onClick: oe(r, ["stop"]),
                  onKeydown: [
                    ue(oe(r, ["prevent", "stop"]), ["enter"]),
                    ue(oe(r, ["prevent", "stop"]), ["space"])
                  ]
                }, null, 8, ["aria-label", "onKeydown"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["aria-label", "disabled", "model-value", "placeholder"])
        ], 16, Jt)
      ]),
      default: C(() => [
        G(w(Je), null, {
          default: C(() => [
            G(w(Qe), { class: "pa-0" }, {
              default: C(() => [
                G(w(et), {
                  "aria-label": g.value,
                  "model-value": e.modelValue,
                  modes: o.value,
                  "onUpdate:modelValue": h[2] || (h[2] = (I) => i("update:modelValue", I))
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
}), ta = /* @__PURE__ */ W(ea, [["__scopeId", "data-v-4652a571"]]), aa = {
  key: 0,
  class: "gs-amount-picker__header"
}, la = {
  key: 0,
  class: "gs-amount-picker__label"
}, sa = ["aria-label"], oa = ["aria-pressed", "disabled", "onClick"], na = ["aria-pressed", "aria-label", "disabled"], ia = {
  key: 1,
  class: "gs-amount-picker__result"
}, ra = {
  key: 2,
  class: "gs-amount-picker__empty"
}, da = { class: "gs-amount-picker__field" }, ua = ["value", "step", "min", "max", "placeholder", "disabled", "aria-label", "aria-invalid", "aria-describedby", "onKeydown"], ca = {
  key: 0,
  class: "gs-amount-picker__unit"
}, ma = {
  key: 1,
  class: "gs-amount-picker__aside"
}, fa = /* @__PURE__ */ O({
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
  setup(e, { emit: a }) {
    const t = e, i = a, d = (v) => t.presets.some((U) => U.value === v), o = L(t.modelValue > 0 && !d(t.modelValue)), n = y(() => t.otherLabel ?? S("amount_picker_other")), g = y(() => t.emptyText ?? S("amount_picker_empty")), p = y(() => !o.value && t.modelValue > 0), V = y(() => !o.value && t.modelValue <= 0);
    function r(v) {
      return !o.value && v.value === t.modelValue;
    }
    function k(v) {
      if (t.disabled) return;
      K = !0;
      const U = r(v);
      o.value = !1, f = !1, b = !1, T.value = !1;
      const z = U ? 0 : v.value;
      i("update:modelValue", z), z > 0 && i("select", { source: "preset", value: z });
    }
    const h = L(null), I = L(t.modelValue > 0 ? String(t.modelValue) : ""), Y = L(null), q = (v) => {
      const U = v === "" ? 0 : Number(v);
      return Number.isNaN(U) ? 0 : U;
    }, T = L(!1);
    function P(v) {
      I.value = v, T.value = !1;
    }
    ie(T, (v, U) => {
      U && !v && de(() => {
        var z;
        return (z = Y.value) == null ? void 0 : z.validate();
      });
    });
    const B = y(
      () => [
        // As a rule too, so a form's validate() and submit agree with the message the field shows.
        () => !T.value || S("amount_picker_unreadable"),
        (v) => v >= t.min || S("rules.min_value", { limit: t.min }),
        ...t.rules,
        (v) => t.max === void 0 || v <= t.max || S("rules.max_value", { limit: t.max })
      ]
    ), s = y(() => q(I.value));
    let f = !1, b = !1, E = !1, F = !1, K = !1;
    ie(
      () => t.modelValue,
      (v) => {
        if (o.value && document.activeElement === h.value) {
          f || (E = !0);
          return;
        }
        le(v);
      }
    );
    function le(v) {
      f = !1, b = !1, E = !1, T.value = !1, o.value = v > 0 && !d(v), q(I.value) !== v && P(v > 0 ? String(v) : "");
    }
    ie(
      () => t.presets.map((v) => v.value).join(","),
      () => {
        const v = t.modelValue;
        v <= 0 || b || (o.value = !d(v));
      }
    );
    async function ne() {
      var v;
      if (!t.disabled) {
        if (K = !0, f = !1, T.value = !1, o.value) {
          b = !1, o.value = !1, P(""), i("update:modelValue", 0), await de(), t.modelValue > 0 && !d(t.modelValue) && (o.value = !0, P(String(t.modelValue)));
          return;
        }
        b = !0, o.value = !0, await de(), (v = h.value) == null || v.focus();
      }
    }
    function se(v) {
      if (t.disabled) return;
      const U = v.target, z = U.value;
      I.value = z, f = !0, b = !0, E = !1, T.value = U.validity.badInput;
      const J = q(z);
      i("update:modelValue", x(J) ? J : 0);
    }
    function x(v) {
      return v >= t.min && (t.max === void 0 || v <= t.max);
    }
    async function u() {
      var z, J;
      if (t.disabled || !f) return;
      f = !1;
      const v = t.modelValue;
      if (v <= 0) return void await ((z = Y.value) == null ? void 0 : z.validate());
      q(I.value) !== v && (P(String(v)), await de());
      const U = await ((J = Y.value) == null ? void 0 : J.validate());
      U != null && U.length || f || t.modelValue !== v || i("select", { source: "custom", value: v });
    }
    let m = !1;
    function $() {
      F = document.activeElement === h.value, K = !1, m = !1, F && window.addEventListener("pointerup", () => m = !0, { once: !0 });
    }
    function H() {
      if (f) return void u();
      if (E) return le(t.modelValue);
      t.modelValue > 0 && q(I.value) !== t.modelValue && P(String(t.modelValue));
    }
    const ae = L(null);
    let he = !1;
    function Me(v) {
      var J;
      const U = v.relatedTarget;
      if (!F && U instanceof Node && ((J = ae.value) != null && J.contains(U))) {
        he = !0, K = !1;
        return;
      }
      if (!F) return H();
      const z = () => setTimeout(() => {
        F = !1, K || H();
      });
      if (m) return void z();
      window.addEventListener("pointerup", z, { once: !0 });
    }
    function Oe(v) {
      var z;
      if (!he) return;
      const U = v.relatedTarget;
      U instanceof Node && ((z = ae.value) != null && z.contains(U)) || (he = !1, U !== h.value && (K || H()));
    }
    function Fe() {
      F = !1;
    }
    function Ne(v) {
      document.activeElement === h.value && v.preventDefault();
    }
    return (v, U) => (l(), c("div", {
      class: R(["gs-amount-picker", { "gs-amount-picker--disabled": e.disabled }])
    }, [
      e.label || v.$slots["label-aside"] ? (l(), c("div", aa, [
        e.label ? (l(), c("span", la, D(e.label), 1)) : A("", !0),
        N(v.$slots, "label-aside", {}, void 0, !0)
      ])) : A("", !0),
      _("div", {
        class: "gs-amount-picker__options",
        role: "group",
        "aria-label": e.label || w(S)("amount_picker_amount"),
        ref_key: "options",
        ref: ae,
        style: Q({ gridTemplateColumns: `repeat(${e.presets.length + 1}, minmax(0, 1fr))` }),
        onFocusout: Oe,
        onPointerdown: $,
        onPointercancel: Fe
      }, [
        (l(!0), c(j, null, ee(e.presets, (z) => (l(), c("button", {
          key: z.value,
          type: "button",
          class: R([
            "gs-amount-picker__option",
            { "gs-amount-picker__option--selected": r(z) }
          ]),
          "aria-pressed": r(z),
          disabled: e.disabled,
          onClick: (J) => k(z)
        }, [
          _("span", null, D(z.label), 1),
          N(v.$slots, "option", {
            preset: z,
            selected: r(z)
          }, void 0, !0)
        ], 10, oa))), 128)),
        _("button", {
          type: "button",
          class: R(["gs-amount-picker__option", { "gs-amount-picker__option--selected": o.value }]),
          "aria-pressed": o.value,
          "aria-label": n.value,
          disabled: e.disabled,
          onClick: ne
        }, [
          G(w(te), {
            icon: "mdi-pencil-outline",
            size: "16"
          }),
          _("span", null, D(n.value), 1)
        ], 10, na)
      ], 44, sa),
      p.value && v.$slots.result ? (l(), c("div", ia, [
        N(v.$slots, "result", { value: e.modelValue }, void 0, !0)
      ])) : V.value ? (l(), c("div", ra, [
        N(v.$slots, "empty", {}, () => [
          Z(D(g.value), 1)
        ], !0)
      ])) : o.value ? (l(), M(w(at), {
        key: 3,
        ref_key: "field",
        ref: Y,
        class: "gs-amount-picker__validator",
        "model-value": s.value,
        rules: B.value,
        "error-messages": T.value ? w(S)("amount_picker_unreadable") : void 0,
        disabled: e.disabled,
        "hide-details": "auto"
      }, {
        default: C(({ messagesId: z, isValid: J }) => [
          _("div", da, [
            _("input", {
              ref_key: "input",
              ref: h,
              class: "gs-amount-picker__input",
              type: "number",
              inputmode: "decimal",
              value: I.value,
              step: e.step,
              min: e.min,
              max: e.max,
              placeholder: e.inputPlaceholder,
              disabled: e.disabled,
              "aria-label": e.inputLabel || e.label || w(S)("amount_picker_amount"),
              "aria-invalid": J.value === !1 ? !0 : void 0,
              "aria-describedby": J.value === !1 ? z.value : void 0,
              onInput: se,
              onKeydown: ue(oe(u, ["prevent"]), ["enter"]),
              onBlur: Me,
              onWheel: Ne
            }, null, 40, ua),
            e.unitLabel ? (l(), c("span", ca, D(e.unitLabel), 1)) : A("", !0),
            v.$slots["field-aside"] ? (l(), c("div", ma, [
              N(v.$slots, "field-aside", { value: e.modelValue }, void 0, !0)
            ])) : A("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model-value", "rules", "error-messages", "disabled"])) : A("", !0)
    ], 2));
  }
}), pa = /* @__PURE__ */ W(fa, [["__scopeId", "data-v-27f752e1"]]), va = ["src", "alt"], ga = { class: "gs-media-card__title-row" }, ha = {
  key: 0,
  class: "gs-media-card__title-action"
}, ba = {
  key: 1,
  class: "gs-media-card__media-extra"
}, _a = {
  key: 0,
  class: "gs-media-card__body"
}, ya = {
  key: 0,
  class: "gs-media-card__footer"
}, ka = /* @__PURE__ */ O({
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
    return (a, t) => (l(), c("article", {
      class: R(["gs-media-card", { "gs-media-card--selected": e.selected }])
    }, [
      _("div", {
        class: "gs-media-card__band",
        style: Q({ backgroundColor: e.bandColor })
      }, [
        e.imageSrc ? (l(), c("img", {
          key: 0,
          class: "gs-media-card__image",
          src: e.imageSrc,
          alt: e.imageAlt,
          loading: "lazy",
          decoding: "async"
        }, null, 8, va)) : A("", !0),
        _("div", ga, [
          (l(), M(me(e.titleTag), { class: "gs-media-card__title" }, {
            default: C(() => [
              Z(D(e.title), 1)
            ]),
            _: 1
          })),
          a.$slots["title-action"] ? (l(), c("div", ha, [
            N(a.$slots, "title-action", {}, void 0, !0)
          ])) : A("", !0)
        ]),
        a.$slots["media-extra"] ? (l(), c("div", ba, [
          N(a.$slots, "media-extra", {}, void 0, !0)
        ])) : A("", !0)
      ], 4),
      a.$slots.default || a.$slots.footer ? (l(), c("div", _a, [
        N(a.$slots, "default", {}, void 0, !0),
        a.$slots.footer ? (l(), c("div", ya, [
          N(a.$slots, "footer", {}, void 0, !0)
        ])) : A("", !0)
      ])) : A("", !0)
    ], 2));
  }
}), wa = /* @__PURE__ */ W(ka, [["__scopeId", "data-v-a78d424a"]]);
function be(e) {
  return (e ?? []).some((a) => a.type === We ? !1 : a.type === Ke ? typeof a.children == "string" && a.children.trim() !== "" : a.type === j ? be(a.children) : !0);
}
const re = (e, { slots: a }) => {
  var i;
  const t = be(e.nodes) ? e.nodes : (i = a.default) == null ? void 0 : i.call(a);
  return be(t) ? Re("div", null, t) : null;
};
re.props = ["nodes"];
const $a = { class: "gs-side-sheet__header" }, Va = { class: "gs-side-sheet__heading" }, Ca = ["id"], xa = ["aria-label"], Da = { class: "gs-side-sheet__body" }, Ta = 1e3;
let pe = null, Ve = 0;
const ce = /* @__PURE__ */ new Set(), Ae = (e) => e instanceof Element ? e.closest('button, a[href], [tabindex], [role="button"]') : null;
function Ie(e) {
  pe = Ae(e.target), Ve = Date.now();
}
function Ee() {
  Ve = Date.now();
}
function Sa(e) {
  ce.add(e), !(ce.size > 1) && (document.addEventListener("pointerdown", Ie, !0), document.addEventListener("pointerup", Ee, !0));
}
function Ga(e) {
  ce.delete(e), !(ce.size > 0) && (document.removeEventListener("pointerdown", Ie, !0), document.removeEventListener("pointerup", Ee, !0), pe = null);
}
const Aa = /* @__PURE__ */ O({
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
  setup(e, { emit: a }) {
    const t = e, i = a, d = Ye(), o = ye(), n = L(null), g = () => ["gs-side-sheet", o.class, o.contentClass, o["content-class"]], p = (s) => s === "role" || s.startsWith("aria-"), V = () => Object.fromEntries(Object.entries(o).filter(([s]) => p(s))), r = () => {
      const s = ["class", "contentClass", "content-class"], f = Object.entries(o).filter(([b]) => !s.includes(b) && !p(b));
      return X(Object.fromEntries(f), { onKeydown: Y });
    }, k = { contentEl: () => {
      var s;
      return (s = n.value) == null ? void 0 : s.contentEl;
    }, openers: [] };
    function h() {
      t.modelValue && i("update:modelValue", !1);
    }
    function I(s) {
      s || h();
    }
    function Y(s) {
      s.key === "Escape" && (s.isComposing || s.keyCode === 229 || s.defaultPrevented) && s.stopPropagation();
    }
    function q() {
      var x;
      const s = document.activeElement, f = (Date.now() - Ve < Ta ? pe : null) ?? (((x = window.event) == null ? void 0 : x.type) === "click" ? Ae(window.event.target) : null), b = !!f && !!s && s !== f && s.contains(f), E = !s || s === document.body || b ? f : s;
      if (pe = null, !(E instanceof HTMLElement) || !E.isConnected) return [];
      const F = E.closest(".v-overlay"), K = F != null && F.classList.contains("v-menu") ? F.id : "", ne = (K ? Array.from(document.querySelectorAll("[aria-controls]")).find(
        (u) => u.getAttribute("aria-controls") === K
      ) : void 0) ?? E, se = Array.from(ce).find((u) => {
        var m;
        return (m = u.contentEl()) == null ? void 0 : m.contains(ne);
      });
      return [ne, ...(se == null ? void 0 : se.openers) ?? []];
    }
    function T(s) {
      if (typeof s.checkVisibility == "function" && !s.checkVisibility()) return !1;
      for (let f = s; f; f = f.parentElement)
        if (getComputedStyle(f).display === "none") return !1;
      return !0;
    }
    const P = (s) => !!s.closest(".v-overlay") && !s.closest(".v-overlay--active");
    function B() {
      var E, F;
      const s = document.activeElement, f = !s || s === document.body || !!((F = (E = n.value) == null ? void 0 : E.contentEl) != null && F.contains(s)) || P(s), b = k.openers.find(
        (K) => K.isConnected && K !== document.body && T(K) && !P(K)
      );
      f && (b == null || b.focus()), k.openers = [];
    }
    return ie(
      () => t.modelValue,
      async (s) => {
        if (s) {
          k.openers = q();
          return;
        }
        await de(), B();
      },
      { immediate: !0 }
    ), ke(() => Sa(k)), ve(() => {
      Ga(k), de(B);
    }), (s, f) => (l(), M(w(lt), X({
      ref_key: "dialog",
      ref: n,
      class: "gs-side-sheet-root",
      "content-class": g(),
      "content-props": r(),
      scrim: "var(--ui-scrim)",
      opacity: 0.28,
      transition: "gs-side-sheet",
      "model-value": e.modelValue,
      width: e.width,
      "aria-labelledby": e.title && !e.ariaLabel && !s.$slots.header ? w(d) : void 0,
      "aria-label": e.ariaLabel ?? (s.$slots.header ? e.title : void 0)
    }, V(), {
      "onUpdate:modelValue": I,
      onAfterLeave: f[0] || (f[0] = (b) => i("afterLeave"))
    }), {
      default: C(() => {
        var b, E;
        return [
          _("div", $a, [
            _("div", Va, [
              N(s.$slots, "header", { close: h }, () => [
                e.title ? (l(), c("h2", {
                  key: 0,
                  id: w(d),
                  class: "gs-side-sheet__title"
                }, D(e.title), 9, Ca)) : A("", !0)
              ])
            ]),
            _("button", {
              type: "button",
              class: "gs-side-sheet__close",
              "aria-label": e.closeLabel || w(S)("close"),
              onClick: h
            }, [
              G(w(te), { "aria-hidden": "true" }, {
                default: C(() => [...f[1] || (f[1] = [
                  Z("mdi-close", -1)
                ])]),
                _: 1
              })
            ], 8, xa)
          ]),
          _("div", Da, [
            N(s.$slots, "default")
          ]),
          G(w(re), {
            nodes: (E = (b = s.$slots).footer) == null ? void 0 : E.call(b),
            class: "gs-side-sheet__footer"
          }, null, 8, ["nodes"])
        ];
      }),
      _: 3
    }, 16, ["content-class", "content-props", "model-value", "width", "aria-labelledby", "aria-label"]));
  }
}), Ia = { class: "gs-empty-state" }, Ea = {
  key: 0,
  class: "gs-empty-state__text"
}, Pa = /* @__PURE__ */ O({
  name: "GsEmptyState",
  __name: "GsEmptyState",
  props: {
    title: {},
    text: { default: void 0 },
    titleTag: { default: "h3" }
  },
  setup(e) {
    return (a, t) => {
      var i, d, o, n;
      return l(), c("div", Ia, [
        G(w(re), {
          nodes: (d = (i = a.$slots).illustration) == null ? void 0 : d.call(i),
          class: "gs-empty-state__illustration"
        }, null, 8, ["nodes"]),
        (l(), M(me(e.titleTag), { class: "gs-empty-state__title" }, {
          default: C(() => [
            Z(D(e.title), 1)
          ]),
          _: 1
        })),
        e.text ? (l(), c("p", Ea, D(e.text), 1)) : A("", !0),
        G(w(re), {
          nodes: (n = (o = a.$slots).actions) == null ? void 0 : n.call(o),
          class: "gs-empty-state__actions"
        }, null, 8, ["nodes"])
      ]);
    };
  }
}), Ba = /* @__PURE__ */ W(Pa, [["__scopeId", "data-v-ad01a9b2"]]), za = { class: "gs-calendar__header" }, La = { class: "gs-calendar__body" }, Ma = 10, Oa = 5, Fa = /* @__PURE__ */ O({
  __name: "GsCalendar",
  props: {
    modelValue: { default: null },
    range: { type: Boolean, default: !1 },
    min: { default: void 0 },
    max: { default: void 0 },
    allowedDates: { type: Function, default: void 0 }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: a }) {
    const t = e, i = a;
    function d(x, u) {
      if (!x) return;
      const m = typeof x == "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(x) : null, $ = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(x);
      if (!Number.isNaN($.getTime()))
        return u === "start" ? new Date($.getFullYear(), $.getMonth(), $.getDate()) : new Date($.getFullYear(), $.getMonth(), $.getDate(), 23, 59, 59, 999);
    }
    const o = y(() => d(t.min, "start")), n = y(() => d(t.max, "end")), g = y(
      () => t.modelValue ? [].concat(t.modelValue) : []
    ), p = y(() => {
      const [x] = g.value, u = g.value[g.value.length - 1];
      if (!t.range || g.value.length < 2) return g.value;
      const m = [];
      for (const $ = new Date(x); $ <= u; $.setDate($.getDate() + 1))
        m.push(new Date($.getFullYear(), $.getMonth(), $.getDate()));
      return m;
    });
    function V() {
      const x = g.value[0] ?? /* @__PURE__ */ new Date();
      return o.value && x < o.value ? o.value : n.value && x > n.value ? n.value : x;
    }
    const r = L(V().getMonth()), k = L(V().getFullYear()), h = L("days"), I = y(
      () => new Intl.DateTimeFormat("en-GB", { month: "long" }).format(new Date(k.value, r.value, 1))
    ), Y = (/* @__PURE__ */ new Date()).getFullYear(), q = y(() => o.value ?? new Date(Y - Ma, 0, 1)), T = y(() => n.value ?? new Date(Y + Oa, 11, 31)), P = y(
      () => !o.value || new Date(k.value, r.value, 1) > o.value
    ), B = y(
      () => !n.value || new Date(k.value, r.value + 1, 1) <= n.value
    );
    function s(x, u) {
      if (!t.allowedDates) return !0;
      for (const m = new Date(x); m <= u; m.setDate(m.getDate() + 1))
        if (t.allowedDates(new Date(m))) return !0;
      return !1;
    }
    const f = (x) => s(new Date(k.value, x, 1), new Date(k.value, x + 1, 0)), b = (x) => s(new Date(x, 0, 1), new Date(x, 11, 31));
    function E(x) {
      h.value = h.value === x ? "days" : x;
    }
    function F(x) {
      const u = new Date(k.value, r.value + x, 1);
      r.value = u.getMonth(), k.value = u.getFullYear();
    }
    function K(x) {
      r.value = x, h.value = "days";
    }
    function le(x) {
      k.value = x, h.value = "days";
    }
    function ne(x) {
      x.stopPropagation();
    }
    function se(x) {
      const u = [].concat(x).map(($) => new Date($));
      if (!t.range) {
        u[0] && i("update:modelValue", u[0]);
        return;
      }
      const [m] = g.value;
      if (!u.length && g.value.length === 1 && m) {
        const $ = new Date(m.getFullYear(), m.getMonth(), m.getDate(), 23, 59, 59, 999);
        i("update:modelValue", [m, $]);
      } else i("update:modelValue", u);
    }
    return (x, u) => (l(), M(mt, {
      class: "gs-calendar",
      rounded: "lg",
      elevation: "8",
      onKeydown: ue(ne, ["enter"])
    }, {
      default: C(() => [
        _("div", za, [
          G(fe, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__month",
            "data-testid": "gs-calendar-month",
            "aria-expanded": h.value === "months",
            onClick: u[0] || (u[0] = (m) => E("months"))
          }, {
            default: C(() => [
              Z(D(I.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          G(fe, {
            variant: "text",
            rounded: "",
            class: "gs-calendar__year",
            "data-testid": "gs-calendar-year",
            "aria-expanded": h.value === "years",
            onClick: u[1] || (u[1] = (m) => E("years"))
          }, {
            default: C(() => [
              Z(D(k.value), 1)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          G(ct),
          _("div", {
            class: R(["gs-calendar__steps", { "gs-calendar__steps--hidden": h.value !== "days" }])
          }, [
            G(fe, {
              icon: "mdi-chevron-left",
              variant: "text",
              density: "comfortable",
              "aria-label": "Previous month",
              "data-testid": "gs-calendar-prev",
              disabled: !P.value,
              onClick: u[2] || (u[2] = (m) => F(-1))
            }, null, 8, ["disabled"]),
            G(fe, {
              icon: "mdi-chevron-right",
              variant: "text",
              density: "comfortable",
              "aria-label": "Next month",
              "data-testid": "gs-calendar-next",
              disabled: !B.value,
              onClick: u[3] || (u[3] = (m) => F(1))
            }, null, 8, ["disabled"])
          ], 2)
        ]),
        _("div", La, [
          h.value === "months" ? (l(), M(rt, {
            key: 0,
            "model-value": r.value,
            year: k.value,
            min: o.value,
            max: n.value,
            "allowed-months": f,
            color: "green",
            "onUpdate:modelValue": K
          }, null, 8, ["model-value", "year", "min", "max"])) : h.value === "years" ? (l(), M(dt, {
            key: 1,
            "model-value": k.value,
            min: q.value,
            max: T.value,
            "allowed-years": b,
            color: "green",
            "onUpdate:modelValue": le
          }, null, 8, ["model-value", "min", "max"])) : (l(), M(ut, {
            key: 2,
            "model-value": p.value,
            month: r.value,
            year: k.value,
            min: o.value,
            max: n.value,
            multiple: e.range ? "range" : !1,
            "allowed-dates": e.allowedDates,
            color: "green",
            "weeks-in-month": "static",
            "onUpdate:modelValue": se,
            "onUpdate:month": u[4] || (u[4] = (m) => r.value = m),
            "onUpdate:year": u[5] || (u[5] = (m) => k.value = m)
          }, null, 8, ["model-value", "month", "year", "min", "max", "multiple", "allowed-dates"]))
        ])
      ]),
      _: 1
    }));
  }
}), Pe = /* @__PURE__ */ W(Fa, [["__scopeId", "data-v-8259688d"]]), Na = ["aria-busy"], Ua = { class: "gs-filter__title" }, Ra = ["disabled", "aria-pressed", "aria-haspopup", "aria-expanded", "onClick"], Wa = { class: "gs-filter__title" }, Ce = 48, Ka = /* @__PURE__ */ O({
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
  setup(e, { emit: a }) {
    const t = e, i = a;
    function d(s, f) {
      if (s.date) return r(s, f.currentTarget);
      s.value !== t.modelValue && i("update:modelValue", s.value);
    }
    const o = L(null), n = L(), g = L(null), p = y(() => t.categories.some((s) => s.date)), V = y({
      get: () => !!o.value,
      set: (s) => {
        s || (o.value = null);
      }
    });
    function r(s, f) {
      n.value = f, g.value = s.value === t.modelValue ? t.date : null, o.value = s;
    }
    ie(o, (s, f) => {
      var b, E;
      s || !f || (b = document.activeElement) != null && b.closest(".gs-filter__calendar") && ((E = n.value) == null || E.focus({ preventScroll: !0 }));
    });
    function k(s) {
      const f = o.value;
      !f || !s || (g.value = s, !(f.date === "range" && (!Array.isArray(s) || s.length < 2)) && (i("update:date", s), f.value !== t.modelValue && i("update:modelValue", f.value), o.value = null));
    }
    const h = y(
      () => t.categories.length ? t.categories : [1, 2, 3].map((s) => ({ title: "", value: `placeholder-${s}` }))
    ), I = L(null), Y = L(!1), q = L(!1);
    function T() {
      const s = I.value;
      s && (Y.value = s.scrollLeft > 1, q.value = s.scrollLeft + s.clientWidth < s.scrollWidth - 1);
    }
    function P(s) {
      var K, le;
      const f = I.value, b = f == null ? void 0 : f.querySelector(".gs-filter__option--active");
      if (!f || !b) return;
      const E = b.offsetLeft, F = E + b.offsetWidth;
      E < f.scrollLeft ? (K = f.scrollTo) == null || K.call(f, { left: E - Ce, behavior: s }) : F > f.scrollLeft + f.clientWidth && ((le = f.scrollTo) == null || le.call(f, { left: F + Ce - f.clientWidth, behavior: s }));
    }
    let B;
    return ke(() => {
      P("auto"), T(), typeof ResizeObserver < "u" && I.value && (B = new ResizeObserver(T), B.observe(I.value));
    }), ve(() => B == null ? void 0 : B.disconnect()), ie(
      () => t.modelValue,
      () => P("smooth"),
      { flush: "post" }
    ), ie(() => t.categories, T, { flush: "post" }), ie(
      () => t.loading,
      () => {
        P("auto"), T();
      },
      { flush: "post" }
    ), (s, f) => (l(), c("div", {
      ref_key: "root",
      ref: I,
      class: R([
        "gs-filter",
        `gs-filter--${e.variant}`,
        {
          "gs-filter--small": e.size === "small",
          "gs-filter--fade-start": Y.value,
          "gs-filter--fade-end": q.value
        }
      ]),
      role: "group",
      "aria-busy": e.loading || void 0,
      onScrollPassive: T
    }, [
      e.loading ? (l(!0), c(j, { key: 0 }, ee(h.value, (b) => (l(), c("span", {
        key: b.value,
        class: "gs-filter__option gs-filter__option--placeholder",
        "aria-hidden": "true"
      }, [
        N(s.$slots, "icon", {
          category: b,
          active: !1
        }, void 0, !0),
        _("span", Ua, D(b.title), 1)
      ]))), 128)) : (l(!0), c(j, { key: 1 }, ee(e.categories, (b) => {
        var E;
        return l(), c("button", {
          key: b.value,
          type: "button",
          class: R([
            "gs-filter__option",
            { "gs-filter__option--active": b.value === e.modelValue }
          ]),
          style: Q(
            b.activeColor ? { "--gs-filter-active-bg": b.activeColor } : void 0
          ),
          disabled: b.disabled,
          "aria-pressed": b.value === e.modelValue,
          "aria-haspopup": b.date ? "dialog" : void 0,
          "aria-expanded": b.date ? ((E = o.value) == null ? void 0 : E.value) === b.value : void 0,
          onClick: (F) => d(b, F)
        }, [
          N(s.$slots, "icon", {
            category: b,
            active: b.value === e.modelValue
          }, () => [
            b.date ? (l(), M($e, {
              key: 0,
              icon: b.date === "range" ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
              size: "18"
            }, null, 8, ["icon"])) : A("", !0)
          ], !0),
          _("span", Wa, D(b.title), 1)
        ], 14, Ra);
      }), 128)),
      p.value ? (l(), M(xe, {
        key: 2,
        modelValue: V.value,
        "onUpdate:modelValue": f[0] || (f[0] = (b) => V.value = b),
        target: n.value,
        "close-on-content-click": !1,
        location: "bottom start"
      }, {
        default: C(() => {
          var b;
          return [
            G(Pe, {
              "model-value": g.value,
              range: ((b = o.value) == null ? void 0 : b.date) === "range",
              min: e.minDate,
              max: e.maxDate,
              "allowed-dates": e.allowedDates,
              class: "gs-filter__calendar",
              "onUpdate:modelValue": k
            }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
          ];
        }),
        _: 1
      }, 8, ["modelValue", "target"])) : A("", !0)
    ], 42, Na));
  }
}), Ya = /* @__PURE__ */ W(Ka, [["__scopeId", "data-v-44304118"]]), qa = O({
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
}), Ha = { class: "gs-tabs" }, ja = ["disabled", "onClick"];
function Za(e, a, t, i, d, o) {
  return l(), c("div", Ha, [
    (l(!0), c(j, null, ee(e.tabs, (n, g) => (l(), c("button", {
      key: g,
      class: R(["gs-tab", { active: e.modelValue === n.value }]),
      disabled: n.disabled,
      onClick: (p) => e.selectTab(n)
    }, D(n.label), 11, ja))), 128))
  ]);
}
const Xa = /* @__PURE__ */ W(qa, [["render", Za], ["__scopeId", "data-v-b020e60d"]]), Ja = ["src"], Qa = /* @__PURE__ */ O({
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
    const a = {
      active: "status-green",
      error: "soft-red",
      inactive: "status-grey"
    }, t = e, i = y(
      () => t.status ? a[t.status] : t.backgroundColor
    ), d = y(() => t.pill || !!t.status), o = y(() => t.bold || !!t.status), n = y(() => {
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
    }), g = y(() => {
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
          return n.value;
        default:
          return "var(--ui-green)";
      }
    }), p = y(() => {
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
    return (V, r) => (l(), c("div", {
      style: Q({
        backgroundColor: `${p.value}`,
        gap: e.label ? d.value ? "6px" : "4px" : "0"
      }),
      class: R(["gs-tag", { "gs-tag--pill": d.value, "gs-tag--small": e.size === "small" }])
    }, [
      e.icon && e.icon.startsWith("mdi") ? (l(), M($e, {
        key: 0,
        icon: e.icon,
        size: "16px",
        style: Q({ color: g.value }),
        class: "gs-tag__icon"
      }, null, 8, ["icon", "style"])) : e.icon && !e.icon.startsWith("mdi") ? (l(), c("img", {
        key: 1,
        src: e.icon,
        style: { width: "16px" },
        alt: "",
        class: "gs-tag__icon"
      }, null, 8, Ja)) : A("", !0),
      _("span", {
        style: Q({ color: n.value, fontWeight: o.value ? "bold" : "normal" }),
        class: "gs-tag__label"
      }, D(e.label), 5)
    ], 6));
  }
}), el = /* @__PURE__ */ W(Qa, [["__scopeId", "data-v-ac620d89"]]), tl = /* @__PURE__ */ O({
  name: "GsSelect",
  inheritAttrs: !1,
  __name: "GsSelect",
  setup(e) {
    return (a, t) => (l(), M(ft, X({
      class: "gs-select",
      density: "compact",
      "hide-details": "",
      variant: "outlined"
    }, a.$attrs), ge({ _: 2 }, [
      ee(a.$slots, (i, d) => ({
        name: d,
        fn: C((o) => [
          N(a.$slots, d, qe(He(o ?? {})), void 0, !0)
        ])
      }))
    ]), 1040));
  }
}), al = /* @__PURE__ */ W(tl, [["__scopeId", "data-v-8b972813"]]), ll = /* @__PURE__ */ O({
  name: "GsDivider",
  __name: "GsDivider",
  props: {
    color: { default: "grey200" },
    length: { default: "100%" },
    thickness: { default: "thick" },
    margin: { default: "0" }
  },
  setup(e) {
    const a = e, t = y(() => {
      switch (a.color) {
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
    return (i, d) => (l(), c("hr", {
      style: Q({
        borderColor: t.value,
        width: a.length,
        borderTopWidth: a.thickness === "thick" ? "1px" : "0px",
        margin: `${a.margin} 0`
      }),
      "aria-orientation": "horizontal",
      class: "gs-divider",
      role: "separator"
    }, null, 4));
  }
}), sl = /* @__PURE__ */ W(ll, [["__scopeId", "data-v-77a02199"]]), ol = (e) => {
  if (e == null) return !0;
  const a = Number(e);
  return Number.isFinite(a) && a >= 0 && Number(a.toFixed(2)) === a;
}, nl = (e) => e == null || Number.isSafeInteger(Number(e)) && Number(e) >= 0 ? !0 : S("rules.positive_integer"), il = (e = 240) => (a) => (a || "").length <= e || S("rules.max_length", { limit: e }), rl = (e) => (a) => !((a || "").length > 0 && (a || "").length < e) || S("rules.min_length", { limit: e }), dl = (e = Number.MAX_SAFE_INTEGER) => (a) => Number(a) <= e || S("rules.max_value", { limit: e }), ul = (e = 0, a) => (t) => Number(t) >= e || a || S("rules.min_value", { limit: e }), cl = (e) => {
  const a = new RegExp(
    "^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$",
    "i"
  );
  if (e) {
    const t = e.startsWith("https://") ? e : "https://" + e;
    return a.test(t) || S("rules.url");
  }
  return !e || S("rules.required");
}, ml = (e) => {
  const a = new RegExp(/^(?!https:\/\/)(?!www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/, "g");
  return e ? a.test(e) : !e;
}, fl = (e) => !!e || S("rules.required"), pl = (e) => /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e) || S("rules.email"), vl = (e) => {
  const a = new RegExp(
    /^(?:(?:[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-zA-Z0-9!#$%&'*+\-/=?^_`{|}~]+)*))$/,
    "g"
  );
  return e ? a.test(e) : !e;
}, gl = (e) => /^(?=.{6,}$)(?=.*[a-z])(?=.*[A-Z])((?=.*\W)).*$/.test(e) || S("rules.password"), hl = (e) => (a) => {
  const t = e.indexOf(a);
  return !e.some((i, d) => i === a && d !== t);
}, bl = (e) => (a) => (a == null ? void 0 : a.length) >= e || S("rules.array_min_length", { limit: e }), Be = O({
  data() {
    return {
      rules: {
        arrayMinLength: bl,
        domain: ml,
        email: pl,
        emailName: vl,
        maxlength: il,
        maxTwoDecimal: ol,
        maxValue: dl,
        minlength: rl,
        minValue: ul,
        password: gl,
        positiveInteger: nl,
        required: fl,
        unique: hl,
        url: cl
      }
    };
  }
}), _l = O({
  name: "GsInput",
  mixins: [Be],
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
function yl(e, a, t, i, d, o) {
  return l(), M(De, X({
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
  }), ge({ _: 2 }, [
    e.$slots["prepend-inner"] ? {
      name: "prepend-inner",
      fn: C(() => [
        N(e.$slots, "prepend-inner", {}, void 0, !0)
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["hide-details", "label", "model-value", "onBlur", "onUpdate:modelValue"]);
}
const ze = /* @__PURE__ */ W(_l, [["render", yl], ["__scopeId", "data-v-7750213e"]]), kl = /* @__PURE__ */ O({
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
  setup(e, { emit: a }) {
    const t = e, i = a, d = L(!1), o = L(null), n = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }), g = y(() => {
      const r = t.modelValue ? [].concat(t.modelValue) : [];
      if (!r.length) return "";
      const k = n.format(new Date(r[0]));
      return !t.range || r.length < 2 ? k : `${k} - ${n.format(new Date(r[r.length - 1]))}`;
    });
    function p(r) {
      d.value = r, o.value = null;
    }
    function V(r) {
      if (Array.isArray(r) && r.length < 2) {
        o.value = r;
        return;
      }
      i("update:modelValue", r), p(!1);
    }
    return (r, k) => (l(), M(xe, {
      "model-value": d.value,
      "close-on-content-click": !1,
      location: "bottom start",
      "onUpdate:modelValue": p
    }, {
      activator: C(({ props: h }) => [
        G(De, X({ ...r.$attrs, ...h }, {
          "model-value": g.value,
          "hide-details": e.hideDetails,
          class: "gs-date-input",
          color: "green",
          "prepend-inner-icon": e.range ? "mdi-calendar-range-outline" : "mdi-calendar-outline",
          variant: "outlined",
          readonly: "",
          "onUpdate:modelValue": k[0] || (k[0] = (I) => I || i("update:modelValue", e.range ? [] : null))
        }), null, 16, ["model-value", "hide-details", "prepend-inner-icon"])
      ]),
      default: C(() => [
        G(Pe, {
          "model-value": o.value ?? e.modelValue,
          range: e.range,
          min: e.min,
          max: e.max,
          "allowed-dates": e.allowedDates,
          "onUpdate:modelValue": V
        }, null, 8, ["model-value", "range", "min", "max", "allowed-dates"])
      ]),
      _: 1
    }, 8, ["model-value"]));
  }
}), wl = { class: "gs-action-button__label" }, $l = { class: "gs-action-button__item-content" }, Vl = { class: "gs-action-button__item-text" }, Cl = { class: "gs-action-button__item-title" }, xl = { class: "gs-action-button__item-description" }, Dl = /* @__PURE__ */ O({
  __name: "GsActionButton",
  props: {
    label: { default: "Actions" },
    items: { default: () => [] },
    disabled: { type: Boolean },
    fullWidth: { type: Boolean },
    width: {}
  },
  emits: ["select"],
  setup(e, { emit: a }) {
    var n;
    const t = e, i = a, d = (n = je()) == null ? void 0 : n.appContext.config.globalProperties.$router;
    function o(g, p) {
      g.to && d && d.push(g.to), i("select", g, p);
    }
    return (g, p) => (l(), M(w(we), {
      offset: 7,
      location: "bottom",
      "close-on-content-click": !0
    }, {
      activator: C(({ props: V }) => [
        G(w(nt), X(V, {
          class: ["gs-action-button", { "gs-action-button--full-width": t.fullWidth }],
          style: t.width ? { width: t.width } : void 0,
          disabled: t.disabled
        }), {
          prepend: C(() => [
            G(w(te), { size: "20" }, {
              default: C(() => [...p[0] || (p[0] = [
                Z("mdi-plus", -1)
              ])]),
              _: 1
            })
          ]),
          append: C(() => [
            G(w(te), { size: "20" }, {
              default: C(() => [...p[1] || (p[1] = [
                Z("mdi-chevron-down", -1)
              ])]),
              _: 1
            })
          ]),
          default: C(() => [
            _("span", wl, D(t.label), 1)
          ]),
          _: 1
        }, 16, ["class", "style", "disabled"])
      ]),
      default: C(() => [
        G(w(st), {
          class: "gs-action-button__menu",
          style: Q(
            t.width ? { width: t.width } : t.fullWidth ? { width: "100%" } : void 0
          )
        }, {
          default: C(() => [
            (l(!0), c(j, null, ee(t.items, (V, r) => (l(), M(w(ot), {
              key: r,
              class: "gs-action-button__item",
              onClick: (k) => o(V, r)
            }, {
              default: C(() => [
                _("div", $l, [
                  G(w(te), {
                    class: "gs-action-button__item-icon",
                    size: "22"
                  }, {
                    default: C(() => [
                      Z(D(V.icon), 1)
                    ]),
                    _: 2
                  }, 1024),
                  _("div", Vl, [
                    _("span", Cl, D(V.title), 1),
                    _("span", xl, D(V.text), 1)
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
}), Tl = /* @__PURE__ */ W(Dl, [["__scopeId", "data-v-b5e0b226"]]), Sl = ["aria-disabled", "aria-label", "tabindex"], Gl = /* @__PURE__ */ O({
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
  setup(e, { emit: a }) {
    const t = e, i = a, d = y(() => [
      "gs-action-card",
      `gs-action-card--${t.variant}`,
      {
        "gs-action-card--danger": t.tone === "danger",
        "gs-action-card--disabled": t.disabled,
        "gs-action-card--full-width": t.fullWidth,
        "gs-action-card--selected": t.selected
      }
    ]), o = (r) => {
      t.disabled || i("click", r);
    };
    let n = !1;
    const g = (r) => {
      r.key === "Enter" ? (r.preventDefault(), r.currentTarget.click()) : r.key === " " && (r.preventDefault(), n = !0);
    }, p = (r) => {
      r.key !== " " || !n || (n = !1, r.currentTarget.click());
    }, V = () => n = !1;
    return (r, k) => (l(), c("div", {
      "aria-disabled": e.disabled,
      "aria-label": e.ariaLabel,
      class: R(d.value),
      style: Q({
        padding: e.padding,
        width: e.width,
        height: e.height
      }),
      tabindex: e.disabled ? -1 : 0,
      role: "button",
      onClick: o,
      onKeydown: oe(g, ["self"]),
      onKeyup: oe(p, ["self"]),
      onBlur: V
    }, [
      N(r.$slots, "default", {}, void 0, !0)
    ], 46, Sl));
  }
}), _e = /* @__PURE__ */ W(Gl, [["__scopeId", "data-v-be8d1693"]]), Al = { class: "gs-tooltip" }, Il = { class: "gs-tooltip__popup" }, El = 'button, a[href], input, label, [role="button"], [role="radio"], [role="checkbox"], [role="switch"]', Pl = /* @__PURE__ */ O({
  __name: "GsTooltip",
  props: {
    text: {},
    variant: {},
    placement: {},
    iconSize: {}
  },
  setup(e) {
    const a = e, t = y(
      () => a.variant === "light" ? "gs-tooltip--light" : "gs-tooltip--dark"
    ), i = y(() => a.placement || "top"), d = L(!1);
    let o = "";
    const n = (p) => o = p.pointerType, g = ({
      onMouseenter: p,
      ...V
    }) => X(V, {
      onPointerenter: n,
      onPointerdown: n,
      // A browser sends a `mouseenter` for a tap too. Vuetify ignores it only where the event has
      // `sourceCapabilities`, which Safari and Firefox do not, so the tap would open the tooltip there.
      onMouseenter: (r) => {
        o !== "touch" && (p == null || p(r));
      },
      onClick: (r) => {
        const k = o === "touch" || o === "pen";
        o = "";
        const h = r.target instanceof Element ? r.target : r.currentTarget;
        k && !(h != null && h.closest(El)) && (d.value = !d.value);
      }
    });
    return (p, V) => (l(), c("div", Al, [
      G(pt, {
        "model-value": d.value,
        class: R([t.value]),
        interactive: !0,
        location: i.value,
        "open-on-click": !p.$slots.activator,
        "close-delay": "100",
        height: "auto",
        "max-width": "250px",
        "open-delay": "100",
        width: "auto",
        "z-index": "2",
        "onUpdate:modelValue": V[0] || (V[0] = (r) => d.value = r)
      }, {
        activator: C(({ props: r }) => [
          p.$slots.activator ? N(p.$slots, "activator", {
            props: g(r)
          }, void 0, !0, 0) : (l(), c("div", X({
            key: 1,
            class: "gs-tooltip__icon-wrapper"
          }, r), [
            G($e, {
              icon: "mdi-information-outline",
              size: e.iconSize || 16,
              class: "gs-tooltip__icon"
            }, null, 8, ["size"])
          ], 16))
        ]),
        default: C(() => [
          _("div", Il, D(a.text), 1)
        ]),
        _: 3
      }, 8, ["model-value", "class", "location", "open-on-click"])
    ]));
  }
}), Le = /* @__PURE__ */ W(Pl, [["__scopeId", "data-v-dd666b57"]]), Bl = { class: "gs-overflow-menu-root" }, zl = ["aria-label"], Ll = ["aria-label"], Ml = {
  key: 0,
  class: "gs-overflow-menu__divider",
  role: "separator"
}, Ol = ["data-key", "aria-label", "onClick"], Fl = { class: "gs-overflow-menu__text" }, Nl = { class: "gs-overflow-menu__label" }, Ul = {
  key: 0,
  class: "gs-overflow-menu__description"
}, Rl = {
  key: 0,
  class: "gs-overflow-menu__status",
  role: "status",
  "aria-live": "polite"
}, Wl = /* @__PURE__ */ O({
  name: "GsOverflowMenu",
  inheritAttrs: !1,
  __name: "GsOverflowMenu",
  props: {
    items: {},
    label: {},
    variant: { default: "plain" }
  },
  emits: ["select", "copied", "copy-error"],
  setup(e, { emit: a }) {
    const t = e, i = a, { results: d, copy: o } = Se(), n = ye(), g = L(!1), p = L(null), V = () => {
      var u, m;
      return (m = (u = p.value) == null ? void 0 : u.activatorEl) == null ? void 0 : m.focus({ preventScroll: !0 });
    }, r = L(null), k = L("");
    let h, I = !1;
    const Y = y(
      () => t.items.map((u, m) => {
        var $;
        return {
          item: u,
          divider: !!u.danger && m > 0 && !(($ = t.items[m - 1]) != null && $.danger)
        };
      })
    ), q = () => {
      var u;
      return Array.from(((u = r.value) == null ? void 0 : u.querySelectorAll('[role="menuitem"]')) ?? []);
    };
    function T() {
      var m;
      const u = document.activeElement;
      return !u || u === document.body || !u.isConnected || !!((m = r.value) != null && m.contains(u));
    }
    let P = !1;
    function B(u) {
      u.key === "Escape" && (P = !0);
    }
    const s = () => window.addEventListener("keydown", B, !0), f = () => window.removeEventListener("keydown", B, !0);
    function b(u) {
      var H;
      if (g.value = u, u) {
        s(), setTimeout(
          () => setTimeout(() => {
            var ae;
            g.value && !I && ((ae = q()[0]) == null || ae.focus());
          })
        );
        return;
      }
      f();
      const m = P;
      P = !1;
      const $ = document.activeElement;
      (m ? T() : $ && ((H = r.value) != null && H.contains($))) && V();
    }
    function E(u) {
      var ae;
      const m = q();
      if (!m.length) return;
      const $ = m.indexOf(document.activeElement);
      let H;
      switch (u.key) {
        case "ArrowDown":
          H = ($ + 1) % m.length;
          break;
        case "ArrowUp":
          H = ($ - 1 + m.length) % m.length;
          break;
        case "Home":
          H = 0;
          break;
        case "End":
          H = m.length - 1;
          break;
        default:
          return;
      }
      u.preventDefault(), (ae = m[H]) == null || ae.focus();
    }
    function F(u) {
      k.value = u, clearTimeout(h), h = setTimeout(() => k.value = "", Te);
    }
    async function K(u) {
      const m = await o(u.key, u.copyText ?? "");
      m && (m.result === "copied" ? (F(S("copied")), i("copied", u.key)) : (F(S("copy_failed")), i("copy-error", u.key, m.reason)));
    }
    function le(u, m) {
      if (m.copyText !== void 0) {
        u.stopPropagation(), K(m);
        return;
      }
      g.value = !1, i("select", m.key), de(() => {
        T() && V();
      });
    }
    const ne = (u) => {
      const m = d.value[u.key];
      return m === "copied" ? S("copied") : m === "failed" ? S("copy_failed") : u.label;
    }, se = (u) => u.description ? `${u.label} ${u.description}` : u.label, x = (u) => {
      const m = d.value[u.key];
      return m === "copied" ? "mdi-check" : m === "failed" ? "mdi-alert-circle-outline" : u.icon;
    };
    return ve(() => {
      I = !0, f(), clearTimeout(h);
    }), (u, m) => (l(), c("div", Bl, [
      G(w(we), {
        ref_key: "menu",
        ref: p,
        "model-value": g.value,
        location: "bottom end",
        offset: 6,
        "onUpdate:modelValue": b
      }, {
        activator: C(({ props: $ }) => [
          _("button", X({ type: "button" }, X($, w(n)), {
            class: [
              "gs-overflow-menu__button",
              `gs-overflow-menu__button--${e.variant}`,
              { "gs-overflow-menu__button--open": g.value }
            ],
            "aria-label": e.label
          }), [
            G(w(te), {
              icon: "mdi-dots-vertical",
              size: "22",
              "aria-hidden": "true"
            })
          ], 16, zl)
        ]),
        default: C(() => [
          _("div", {
            ref_key: "panel",
            ref: r,
            class: "gs-overflow-menu",
            role: "menu",
            "aria-label": e.label,
            onKeydown: E
          }, [
            (l(!0), c(j, null, ee(Y.value, ({ item: $, divider: H }) => (l(), c(j, {
              key: $.key
            }, [
              H ? (l(), c("div", Ml)) : A("", !0),
              _("button", {
                type: "button",
                role: "menuitem",
                tabindex: "-1",
                "data-key": $.key,
                "aria-label": se($),
                class: R([
                  "gs-overflow-menu__item",
                  {
                    "gs-overflow-menu__item--danger": $.danger,
                    [`gs-overflow-menu__item--${w(d)[$.key]}`]: w(d)[$.key]
                  }
                ]),
                onClick: (ae) => le(ae, $)
              }, [
                x($) ? (l(), M(w(te), {
                  key: 0,
                  icon: x($),
                  size: "18",
                  class: "gs-overflow-menu__icon",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : A("", !0),
                _("span", Fl, [
                  _("span", Nl, D(ne($)), 1),
                  $.description ? (l(), c("span", Ul, D($.description), 1)) : A("", !0)
                ])
              ], 10, Ol)
            ], 64))), 128))
          ], 40, Ll)
        ]),
        _: 1
      }, 8, ["model-value"]),
      g.value || k.value ? (l(), c("span", Rl, D(k.value), 1)) : A("", !0)
    ]));
  }
}), Kl = /* @__PURE__ */ W(Wl, [["__scopeId", "data-v-db772548"]]), Yl = {
  key: 0,
  class: "gs-list-item__icon",
  "aria-hidden": "true"
}, ql = { class: "gs-list-item__content" }, Hl = { class: "gs-list-item__heading" }, jl = { class: "gs-list-item__title" }, Zl = /* @__PURE__ */ O({
  name: "GsListItem",
  __name: "GsListItem",
  props: {
    title: { default: void 0 },
    icon: { default: void 0 },
    interactive: { type: Boolean, default: !1 }
  },
  setup(e) {
    return (a, t) => {
      var i, d, o, n, g, p, V, r;
      return l(), c("div", {
        class: R(["gs-list-item", { "gs-list-item--interactive": e.interactive }])
      }, [
        G(w(re), {
          nodes: (d = (i = a.$slots).leading) == null ? void 0 : d.call(i),
          class: "gs-list-item__leading"
        }, {
          default: C(() => [
            e.icon ? (l(), c("span", Yl, [
              G(w(te), {
                icon: e.icon,
                size: "22"
              }, null, 8, ["icon"])
            ])) : A("", !0)
          ]),
          _: 1
        }, 8, ["nodes"]),
        _("div", ql, [
          _("div", Hl, [
            _("span", jl, [
              N(a.$slots, "title", {}, () => [
                Z(D(e.title), 1)
              ], !0)
            ]),
            G(w(re), {
              nodes: (n = (o = a.$slots).tag) == null ? void 0 : n.call(o),
              class: "gs-list-item__tag"
            }, null, 8, ["nodes"])
          ]),
          G(w(re), {
            nodes: (p = (g = a.$slots).default) == null ? void 0 : p.call(g),
            class: "gs-list-item__meta"
          }, null, 8, ["nodes"])
        ]),
        G(w(re), {
          nodes: (r = (V = a.$slots).trailing) == null ? void 0 : r.call(V),
          class: "gs-list-item__trailing"
        }, null, 8, ["nodes"])
      ], 2);
    };
  }
}), Xl = /* @__PURE__ */ W(Zl, [["__scopeId", "data-v-2a89e932"]]), Jl = { class: "gs-preset-input" }, Ql = { class: "gs-preset-input__card-content" }, es = { class: "gs-preset-input__card-label" }, ts = { class: "gs-preset-input__card-value" }, as = { class: "gs-preset-input__card-content gs-preset-input__card-content--custom" }, ls = { class: "gs-preset-input__card-label gs-preset-input__card-label--custom" }, ss = {
  key: 0,
  class: "gs-preset-input__input-wrapper"
}, os = /* @__PURE__ */ O({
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
  setup(e, { emit: a }) {
    const t = e, i = y(() => t.presets.findIndex((T) => T.value === t.modelValue)), d = L(!1), o = L(null), n = L(-1), g = y(() => n.value !== -1 ? n.value : d.value ? t.presets.length : Math.max(i.value, 0)), p = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }, V = () => {
      var T;
      return Array.from(((T = o.value) == null ? void 0 : T.querySelectorAll(':scope > [role="radio"]')) ?? []);
    };
    function r(T) {
      n.value = V().findIndex((P) => P.contains(T.target));
    }
    function k(T) {
      const P = p[T.key], B = V(), s = B.indexOf(T.target);
      !P || s === -1 || (T.preventDefault(), B[(s + P + B.length) % B.length].focus());
    }
    ke(() => {
      d.value = t.modelValue ? i.value === -1 : !1;
    });
    const h = a;
    function I(T) {
      const P = typeof T == "number" ? T : Number(T);
      h("update:model-value", P);
    }
    function Y(T) {
      d.value = !1, h("update:model-value", t.presets[T].value);
    }
    function q() {
      d.value = !0, h("update:model-value", 0);
    }
    return (T, P) => (l(), c("div", Jl, [
      _("div", {
        ref_key: "cards",
        ref: o,
        class: "gs-preset-input__cards",
        role: "radiogroup",
        onFocusin: r,
        onFocusout: P[0] || (P[0] = (B) => n.value = -1),
        onKeydown: k
      }, [
        (l(!0), c(j, null, ee(t.presets, (B, s) => (l(), M(_e, {
          key: B.value,
          "aria-checked": i.value === s && !d.value,
          "aria-label": B.label,
          selected: i.value === s && !d.value,
          tabindex: g.value === s ? 0 : -1,
          class: "gs-preset-input__card",
          "full-width": "",
          padding: "16px 24px",
          role: "radio",
          onClick: (f) => Y(s)
        }, {
          default: C(() => [
            _("div", Ql, [
              _("div", es, [
                Z(D(B.label) + " ", 1),
                B.info ? (l(), M(Le, {
                  key: 0,
                  text: B.info,
                  class: "gs-preset-input__info"
                }, null, 8, ["text"])) : A("", !0)
              ]),
              _("div", ts, D(t.prefix || "") + D(B.value) + D(t.postfix || ""), 1)
            ])
          ]),
          _: 2
        }, 1032, ["aria-checked", "aria-label", "selected", "tabindex", "onClick"]))), 128)),
        G(_e, {
          "aria-checked": d.value,
          "aria-label": w(S)("set_your_own"),
          selected: d.value,
          tabindex: g.value === t.presets.length ? 0 : -1,
          class: "gs-preset-input__card",
          padding: "16px 24px",
          role: "radio",
          onClick: q
        }, {
          default: C(() => [
            _("div", as, [
              _("div", ls, D(w(S)("set_your_own")), 1)
            ])
          ]),
          _: 1
        }, 8, ["aria-checked", "aria-label", "selected", "tabindex"])
      ], 544),
      d.value ? (l(), c("div", ss, [
        G(ze, {
          "hide-details": t.inputHideDetails ?? !1,
          label: t.inputLabel || "",
          "model-value": t.modelValue,
          placeholder: t.inputPlaceholder,
          rules: t.inputRules,
          type: "number",
          autofocus: "",
          "onUpdate:modelValue": I
        }, ge({ _: 2 }, [
          e.prependInner ? {
            name: "prepend-inner",
            fn: C(() => [
              _("strong", null, D(e.prependInner), 1)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["hide-details", "label", "model-value", "placeholder", "rules"])
      ])) : A("", !0)
    ]));
  }
}), ns = /* @__PURE__ */ W(os, [["__scopeId", "data-v-4b8d689e"]]), is = {
  key: 0,
  class: "simple-table__loading"
}, rs = { class: "simple-table__header" }, ds = ["aria-hidden"], us = {
  key: 2,
  class: "simple-table__empty"
}, cs = /* @__PURE__ */ O({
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
  setup(e, { emit: a }) {
    const t = e, i = a, d = y(() => ({
      "--simple-table-min-height": t.minHeight
    })), o = (n) => {
      t.rowsClickable && i("row-click", n);
    };
    return (n, g) => (l(), c("div", {
      class: R(["simple-table", { "simple-table--clickable": e.rowsClickable }]),
      style: Q(d.value)
    }, [
      e.loading ? (l(), c("div", is, [
        (l(!0), c(j, null, ee(e.skeletonRowCount, (p) => (l(), M(vt, {
          key: p,
          class: "simple-table__skeleton",
          type: "text"
        }))), 128))
      ])) : e.items.length ? (l(), c(j, { key: 1 }, [
        _("div", rs, [
          (l(!0), c(j, null, ee(e.columns, (p) => (l(), c("span", {
            key: p.id,
            "aria-hidden": p.ariaHidden || void 0
          }, D(p.label), 9, ds))), 128))
        ]),
        (l(!0), c(j, null, ee(e.items, (p) => (l(), M(me(e.rowsClickable ? "button" : "div"), X({
          key: p.key,
          class: "simple-table__row"
        }, { ref_for: !0 }, e.rowsClickable ? { type: "button" } : {}, {
          onClick: (V) => o(p)
        }), {
          default: C(() => [
            N(n.$slots, "row", { item: p })
          ]),
          _: 2
        }, 1040, ["onClick"]))), 128))
      ], 64)) : (l(), c("div", us, [
        N(n.$slots, "empty")
      ]))
    ], 6));
  }
}), ms = {
  key: 1,
  class: "gs-layout-card__description"
}, fs = {
  key: 0,
  class: "gs-layout-card__actions"
}, ps = {
  key: 1,
  class: "gs-layout-card__body"
}, vs = {
  key: 2,
  class: "gs-layout-card__footer"
}, gs = /* @__PURE__ */ O({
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
    const a = e, t = ye(), i = Ze(), d = y(() => [
      "gs-layout-card",
      `gs-layout-card--${a.variant}`,
      `gs-layout-card--padding-${a.padding}`,
      {
        "gs-layout-card--flush-mobile": a.flushOnMobile,
        "gs-layout-card--stretch": a.stretch,
        "gs-layout-card--gap-md": a.contentGap === "md",
        "gs-layout-card--has-footer": !!i.footer
      },
      t.class
    ]), o = y(() => {
      const n = { ...t };
      return delete n.class, n;
    });
    return (n, g) => (l(), c("section", X({ class: d.value }, o.value), [
      e.title || e.description || n.$slots.header || n.$slots.actions ? (l(), c("header", {
        key: 0,
        class: R([
          "gs-layout-card__header",
          { "gs-layout-card__header--with-actions": n.$slots.actions }
        ])
      }, [
        N(n.$slots, "header", {}, () => [
          _("div", {
            class: R([
              "gs-layout-card__heading",
              { "gs-layout-card__heading--with-description": e.description }
            ])
          }, [
            e.title ? (l(), M(me(e.titleTag), {
              key: 0,
              class: R(["gs-layout-card__title", `gs-layout-card__title--${e.titleSize}`])
            }, {
              default: C(() => [
                Z(D(e.title), 1)
              ]),
              _: 1
            }, 8, ["class"])) : A("", !0),
            e.description ? (l(), c("p", ms, D(e.description), 1)) : A("", !0)
          ], 2)
        ], !0),
        n.$slots.actions ? (l(), c("div", fs, [
          N(n.$slots, "actions", {}, void 0, !0)
        ])) : A("", !0)
      ], 2)) : A("", !0),
      n.$slots.default ? (l(), c("div", ps, [
        N(n.$slots, "default", {}, void 0, !0)
      ])) : A("", !0),
      n.$slots.footer ? (l(), c("div", vs, [
        N(n.$slots, "footer", {}, void 0, !0)
      ])) : A("", !0)
    ], 16));
  }
}), hs = /* @__PURE__ */ W(gs, [["__scopeId", "data-v-184a34e0"]]), bs = {
  GsButton: xt,
  GsAlertBar: $t,
  GsFilter: Ya,
  GsMediaCard: wa,
  GsAmountPicker: pa,
  GsSideSheet: Aa,
  GsEmptyState: Ba,
  GsCopyButton: Ge,
  GsCodeBlock: Xt,
  GsColorPicker: ta,
  GsTabs: Xa,
  GsTag: el,
  GsSelect: al,
  GsDivider: sl,
  GsInput: ze,
  GsDateInput: kl,
  RulesMixin: Be,
  GsActionButton: Tl,
  GsActionCard: _e,
  GsTooltip: Le,
  GsOverflowMenu: Kl,
  GsListItem: Xl,
  GsPresetInput: ns,
  GsSimpleTable: cs,
  GsLayoutCard: hs
}, Is = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  // It installs no plugin: the app brings its own Vuetify.
  install(e) {
    for (const [a, t] of Object.entries(bs))
      e.component(a, t);
  }
};
export {
  Tl as GsActionButton,
  _e as GsActionCard,
  $t as GsAlertBar,
  pa as GsAmountPicker,
  xt as GsButton,
  Xt as GsCodeBlock,
  ta as GsColorPicker,
  Ge as GsCopyButton,
  kl as GsDateInput,
  sl as GsDivider,
  Ba as GsEmptyState,
  Ya as GsFilter,
  ze as GsInput,
  hs as GsLayoutCard,
  Xl as GsListItem,
  wa as GsMediaCard,
  Kl as GsOverflowMenu,
  ns as GsPresetInput,
  al as GsSelect,
  Aa as GsSideSheet,
  cs as GsSimpleTable,
  Xa as GsTabs,
  el as GsTag,
  Le as GsTooltip,
  Be as RulesMixin,
  Is as default
};
