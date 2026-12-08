export interface GsFilterCategory {
    title: string;
    value: string;
    disabled?: boolean;
    activeColor?: string;
}
type __VLS_Props = {
    modelValue?: string;
    categories: GsFilterCategory[];
    variant?: 'dark' | 'light';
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
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {
    variant: "dark" | "light";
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