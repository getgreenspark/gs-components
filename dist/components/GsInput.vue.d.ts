declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    modelValue: {
        type: (StringConstructor | NumberConstructor)[];
    };
    hideDetails: {
        default: boolean;
        type: BooleanConstructor;
    };
    label: {
        type: StringConstructor;
    };
}>, {}, {}, {}, {
    input(v: string): void;
    blur(e: MouseEvent): void;
    updateError(e: KeyboardEvent): void;
}, import('vue').DefineComponent<{}, {}, {
    rules: {
        arrayMinLength: (minLength: number) => (value: Array<unknown>) => boolean | string;
        domain: (value: string) => boolean;
        email: (value: string) => boolean | string;
        emailName: (value: string) => boolean;
        maxlength: (maxLength?: number) => <Type>(value: string | Array<Type>) => boolean | string;
        maxTwoDecimal: (value: number) => boolean;
        maxValue: (maxValue?: number) => (v: number | string) => boolean | string;
        minlength: (minLength: number) => <Type>(value: string | Array<Type>) => boolean | string;
        minValue: (minValue?: number, validationText?: string) => (v: number | string) => boolean | string;
        password: (value: string) => boolean | string;
        positiveInteger: (value: number) => boolean | string;
        required: (value: number | string) => boolean | string;
        unique: <Type>(collection: Array<Type>) => (value: Type) => boolean;
        url: (value: string) => boolean | string;
    };
}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>, import('vue').ComponentOptionsMixin, ("update:modelValue" | "blur" | "update:error")[], "update:modelValue" | "blur" | "update:error", import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    modelValue: {
        type: (StringConstructor | NumberConstructor)[];
    };
    hideDetails: {
        default: boolean;
        type: BooleanConstructor;
    };
    label: {
        type: StringConstructor;
    };
}>> & Readonly<{
    onBlur?: ((...args: any[]) => any) | undefined;
    "onUpdate:modelValue"?: ((...args: any[]) => any) | undefined;
    "onUpdate:error"?: ((...args: any[]) => any) | undefined;
}>, {
    hideDetails: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
//# sourceMappingURL=GsInput.vue.d.ts.map