type ButtonType = 'primary' | 'secondary' | 'tertiary' | 'success' | 'danger' | 'info' | 'link' | 'icon' | 'outlined';
type ButtonSize = 'small' | 'large';
type ButtonTag = 'a' | 'button' | 'router-link';
type AnchorTarget = '_blank' | '_self' | '_parent' | '_top';
type ButtonProps = {
    tag?: ButtonTag;
    type?: ButtonType;
    size?: ButtonSize;
    icon?: string;
    disabled?: boolean;
    loading?: boolean;
    fullWidth?: boolean;
    href?: string;
    width?: string;
    target?: AnchorTarget;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
    __VLS_RootEl: any;
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import('vue').DefineComponent<ButtonProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<ButtonProps> & Readonly<{}>, {
    type: ButtonType;
    tag: ButtonTag;
    target: AnchorTarget;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsButton.vue.d.ts.map