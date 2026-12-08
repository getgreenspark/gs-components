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
    /** The date or range picked for a date option (`v-model:date`). */
    date?: Date | Date[] | null;
    /** The first day the date option's calendar offers. */
    minDate?: Date | string;
    /** The last day the date option's calendar offers. */
    maxDate?: Date | string;
    /** Which days the date option's calendar offers. */
    allowedDates?: (date: unknown) => boolean;
    loading?: boolean;
    iconOnly?: boolean;
};
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        icon?(props: {
            category: GsFilterCategory;
            active: boolean;
        }): unknown;
    }> & {
        icon?(props: {
            category: GsFilterCategory;
            active: boolean;
        }): unknown;
    };
    refs: {
        root: HTMLDivElement;
    };
    rootEl: HTMLDivElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update:modelValue": (value: string) => any;
    "update:date": (value: Date | Date[]) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
    "onUpdate:date"?: ((value: Date | Date[]) => any) | undefined;
}>, {
    loading: boolean;
    variant: "dark" | "light";
    allowedDates: (date: unknown) => boolean;
    minDate: Date | string;
    maxDate: Date | string;
    date: Date | Date[] | null;
    iconOnly: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    root: HTMLDivElement;
}, HTMLDivElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsFilter.vue.d.ts.map