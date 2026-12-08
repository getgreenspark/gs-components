type __VLS_Props = {
    text: string;
    label?: string;
    size?: 'small' | 'large';
    disabled?: boolean;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    error: (reason: unknown) => any;
    copied: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onError?: ((reason: unknown) => any) | undefined;
    onCopied?: (() => any) | undefined;
}>, {
    disabled: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLButtonElement>;
declare const _default: typeof __VLS_export;
export default _default;
//# sourceMappingURL=GsCopyButton.vue.d.ts.map