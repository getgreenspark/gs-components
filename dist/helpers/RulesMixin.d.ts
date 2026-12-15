export declare const RulesMixin: import('vue').DefineComponent<{}, {}, {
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
}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
//# sourceMappingURL=RulesMixin.d.ts.map