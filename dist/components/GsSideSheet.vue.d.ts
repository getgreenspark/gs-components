type __VLS_Props = {
    /** Whether the sheet is open (`v-model`). */
    modelValue: boolean;
    /** A number, or a string without a unit, is read as pixels. Under 600px wide the sheet always fills the screen. */
    width?: number | string;
    title?: string;
    /** The dialog's name when there is no `title`, or when the `header` slot replaces it. */
    ariaLabel?: string;
    /** Accessible name of the close button. */
    closeLabel?: string;
};
type __VLS_Slots = {
    /** Replaces the title; the close button stays at the end of the row. */
    header?(props: {
        close: () => void;
    }): unknown;
    /** The scrolling body. */
    default?(): unknown;
    /** Sticks to the bottom of the sheet, e.g. a row of buttons. */
    footer?(): unknown;
};
declare const __VLS_base: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update:modelValue": (value: boolean) => any;
    close: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
    onClose?: (() => any) | undefined;
}>, {
    title: string;
    width: string | number;
    ariaLabel: string;
    closeLabel: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsSideSheet.vue.d.ts.map