import { Rule } from '../helpers/validation.ts';
interface Preset {
    label: string;
    value: number;
    info?: string;
}
type __VLS_Props = {
    presets: Preset[];
    modelValue: number;
    prefix?: string;
    postfix?: string;
    inputLabel?: string;
    inputPlaceholder?: string;
    inputRules?: Rule[];
    inputHideDetails?: boolean;
    prependInner?: string;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update:model-value": (value: number) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:model-value"?: ((value: number) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const _default: typeof __VLS_export;
export default _default;
//# sourceMappingURL=GsPresetInput.vue.d.ts.map