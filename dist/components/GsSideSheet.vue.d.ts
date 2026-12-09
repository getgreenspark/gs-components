declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<import('vue').DefineComponent<{
    /** Whether the sheet is open (`v-model`). */
    modelValue: boolean;
    /** A number, or a string without a unit, is read as pixels. Under 600px wide the sheet always fills the screen. */
    width?: number | string;
    title?: string;
    /** The dialog's name when there is no `title`, or when the `header` slot replaces it. */
    ariaLabel?: string;
    /** Accessible name of the close button. */
    closeLabel?: string;
    /**
     * Keeps the body mounted (hidden) once the sheet has opened, so work a control in it started, such as a
     * pop-up whose callbacks the control handles, outlives the sheet closing.
     */
    keepContent?: boolean;
}, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update:modelValue": (value: boolean) => any;
    close: () => any;
    afterEnter: () => any;
    afterLeave: () => any;
}, string, import('vue').PublicProps, Readonly<{
    /** Whether the sheet is open (`v-model`). */
    modelValue: boolean;
    /** A number, or a string without a unit, is read as pixels. Under 600px wide the sheet always fills the screen. */
    width?: number | string;
    title?: string;
    /** The dialog's name when there is no `title`, or when the `header` slot replaces it. */
    ariaLabel?: string;
    /** Accessible name of the close button. */
    closeLabel?: string;
    /**
     * Keeps the body mounted (hidden) once the sheet has opened, so work a control in it started, such as a
     * pop-up whose callbacks the control handles, outlives the sheet closing.
     */
    keepContent?: boolean;
}> & Readonly<{
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
    onClose?: (() => any) | undefined;
    onAfterEnter?: (() => any) | undefined;
    onAfterLeave?: (() => any) | undefined;
}>, {
    title: string;
    width: string | number;
    ariaLabel: string;
    closeLabel: string;
    keepContent: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>, {
    /** Replaces the title; the close button stays at the end of the row. */
    header?(props: {
        close: () => void;
    }): unknown;
    /** The body, the only part of the sheet that scrolls. */
    default?(): unknown;
    /**
     * Pinned to the bottom of the sheet, e.g. a row of buttons, laid out in a row aligned to the end (give a single wrapper
     * `flex: 1` to fill the width). The footer is left out when the slot
     * renders nothing, but a component always counts as content: put `v-if` on `<template #footer>`.
     */
    footer?(): unknown;
}>;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsSideSheet.vue.d.ts.map