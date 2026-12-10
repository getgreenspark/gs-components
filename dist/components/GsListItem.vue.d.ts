type __VLS_Props = {
    title?: string;
    /** An icon in a soft green circle at the start, unless the `leading` slot replaces it. */
    icon?: string;
    /** A green border on hover, for a row that opens something. */
    interactive?: boolean;
};
type __VLS_Slots = {
    /** Replaces the icon at the start, e.g. a logo. */
    leading?(): unknown;
    /** Replaces the title text, e.g. with a button that opens the row. */
    title?(): unknown;
    /** Beside the title, e.g. a status tag. */
    tag?(): unknown;
    /** Meta lines under the title. */
    default?(): unknown;
    /** At the end of the row: pills, switches and a menu. */
    trailing?(): unknown;
};
declare const __VLS_base: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    title: string;
    icon: string;
    interactive: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsListItem.vue.d.ts.map