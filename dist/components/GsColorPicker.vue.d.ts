export type GsColorMode = 'rgb' | 'rgba' | 'hsl' | 'hsla' | 'hex' | 'hexa';
type __VLS_Props = {
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    colorModes?: GsColorMode[];
    clearable?: boolean;
    modelValue?: string;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update:modelValue": (value: string) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {
    label: string;
    disabled: boolean;
    modelValue: string;
    placeholder: string;
    colorModes: GsColorMode[];
    clearable: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
//# sourceMappingURL=GsColorPicker.vue.d.ts.map