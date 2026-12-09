type Color = 'beige' | 'black' | 'pastel-green' | 'grey' | 'emerald-green' | 'soft-green' | 'soft-red';
interface Props {
    label: string;
    backgroundColor?: Color;
    icon?: string;
    bold?: boolean;
    /** A fully rounded tag with more padding, e.g. for a row of chips. */
    pill?: boolean;
}
declare const __VLS_export: import('vue').DefineComponent<Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<Props> & Readonly<{}>, {
    bold: boolean;
    icon: string;
    backgroundColor: Color;
    pill: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const _default: typeof __VLS_export;
export default _default;
//# sourceMappingURL=GsTag.vue.d.ts.map