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
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update:modelValue": (value: Date | Date[] | null) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:modelValue"?: ((value: Date | Date[] | null) => any) | undefined;
}>, {
    modelValue: Date | Date[] | null;
    range: boolean;
    min: Date | string;
    max: Date | string;
    allowedDates: (date: unknown) => boolean;
    hideDetails: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;
//# sourceMappingURL=GsDateInput.vue.d.ts.map