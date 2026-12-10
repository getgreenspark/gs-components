export interface GsFilterCategory {
    title: string;
    value: string;
    disabled?: boolean;
    activeColor?: string;
    /** Picks a date ('single') or a date range ('range') from a calendar before it is selected. */
    date?: 'single' | 'range';
}
type __VLS_Props = {
    modelValue?: string;
    categories: GsFilterCategory[];
    variant?: 'dark' | 'light';
    /** 'small' is a compact 28px bar, e.g. a unit switch beside a label. */
    size?: 'default' | 'small';
    /** The date or range picked for a date option (`v-model:date`). */
    date?: Date | Date[] | null;
    /** The first day the date option's calendar offers. */
    minDate?: Date | string;
    /** The last day the date option's calendar offers. */
    maxDate?: Date | string;
    /** Which days the date option's calendar offers. */
    allowedDates?: (date: unknown) => boolean;
    loading?: boolean;
};
type __VLS_Slots = {
    icon?(props: {
        category: GsFilterCategory;
        active: boolean;
    }): unknown;
};
declare const __VLS_base: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update:modelValue": (value: string) => any;
    "update:date": (value: Date | Date[]) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
    "onUpdate:date"?: ((value: Date | Date[]) => any) | undefined;
}>, {
    size: "small" | "default";
    loading: boolean;
    variant: "dark" | "light";
    date: Date | Date[] | null;
    allowedDates: (date: unknown) => boolean;
    minDate: string | Date;
    maxDate: string | Date;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsFilter.vue.d.ts.map