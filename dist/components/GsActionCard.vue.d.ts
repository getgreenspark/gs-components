interface Props {
    padding: string;
    width?: string;
    height?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    ariaLabel?: string;
    selected?: boolean;
}
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
    __VLS_RootEl: HTMLDivElement;
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import('vue').DefineComponent<Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    click: (event: MouseEvent) => any;
}, string, import('vue').PublicProps, Readonly<Props> & Readonly<{
    onClick?: ((event: MouseEvent) => any) | undefined;
}>, {
    fullWidth: boolean;
    disabled: boolean;
    width: string;
    height: string;
    selected: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsActionCard.vue.d.ts.map