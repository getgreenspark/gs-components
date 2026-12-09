declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<import('vue').DefineComponent<{
    /**
     * Whether the sheet is open (`v-model`). Do not open it from inside a Vuetify dialog: the dialog
     * stacks above the sheet and keeps focus. A popup (menu, select) or dialog opened from the sheet
     * is fine.
     */
    modelValue: boolean;
    /** A number is read as pixels. Under 600px wide the sheet always fills the screen. */
    width?: number | string;
    title?: string;
    /** The dialog's name when there is no `title`, or when the `header` slot replaces it. */
    ariaLabel?: string;
    /** Accessible name of the close button. */
    closeLabel?: string;
}, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update:modelValue": (value: boolean) => any;
    close: () => any;
}, string, import('vue').PublicProps, Readonly<{
    /**
     * Whether the sheet is open (`v-model`). Do not open it from inside a Vuetify dialog: the dialog
     * stacks above the sheet and keeps focus. A popup (menu, select) or dialog opened from the sheet
     * is fine.
     */
    modelValue: boolean;
    /** A number is read as pixels. Under 600px wide the sheet always fills the screen. */
    width?: number | string;
    title?: string;
    /** The dialog's name when there is no `title`, or when the `header` slot replaces it. */
    ariaLabel?: string;
    /** Accessible name of the close button. */
    closeLabel?: string;
}> & Readonly<{
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
    onClose?: (() => any) | undefined;
}>, {
    title: string;
    width: string | number;
    ariaLabel: string;
    closeLabel: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>, {
    /** Replaces the title; the close button stays at the end of the row. */
    header?(props: {
        close: () => void;
    }): unknown;
    /** The scrolling body. */
    default?(): unknown;
    /** Sticks to the bottom of the sheet, e.g. a row of buttons. */
    footer?(): unknown;
}>;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsSideSheet.vue.d.ts.map