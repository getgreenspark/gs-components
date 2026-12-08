/**
 * A calendar with a month button and a year button in its header: each opens its own list.
 * Built from Vuetify's date picker parts, whose own header has one button for both.
 */
type __VLS_Props = {
    /** The picked date, or the dates of the range with `range`. */
    modelValue?: Date | Date[] | null;
    /** Pick a range: the first click starts it, the second ends it. */
    range?: boolean;
    /** The first day that can be picked. */
    min?: Date | string;
    /** The last day that can be picked. */
    max?: Date | string;
    /** Which days can be picked. */
    allowedDates?: (date: unknown) => boolean;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update:modelValue": (value: Date | Date[]) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:modelValue"?: ((value: Date | Date[]) => any) | undefined;
}>, {
    modelValue: Date | Date[] | null;
    max: string | Date;
    min: string | Date;
    range: boolean;
    allowedDates: (date: unknown) => boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
//# sourceMappingURL=GsCalendar.vue.d.ts.map