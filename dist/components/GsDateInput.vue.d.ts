type __VLS_Props = {
    modelValue?: Date | Date[] | null;
    range?: boolean;
    hideDetails?: boolean;
    /** The first day that can be picked. */
    min?: Date | string;
    /** The last day that can be picked. */
    max?: Date | string;
    /** Which days can be picked. */
    allowedDates?: (date: unknown) => boolean;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update:modelValue": (value: Date | Date[] | null) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:modelValue"?: ((value: Date | Date[] | null) => any) | undefined;
}>, {
    modelValue: Date | Date[] | null;
    hideDetails: boolean;
    max: string | Date;
    min: string | Date;
    range: boolean;
    allowedDates: (date: unknown) => boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
//# sourceMappingURL=GsDateInput.vue.d.ts.map