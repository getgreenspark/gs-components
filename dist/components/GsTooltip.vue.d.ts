type __VLS_Props = {
    text: string;
    variant?: "light" | "dark";
    placement?: "top" | "bottom" | "left" | "right";
    iconSize?: 16 | 20 | 24;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        activator?: (props: {
            props: Record<string, unknown>;
        }) => any;
    };
    __VLS_RootEl: HTMLDivElement;
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsTooltip.vue.d.ts.map