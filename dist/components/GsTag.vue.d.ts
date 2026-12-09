type Color = 'beige' | 'black' | 'pastel-green' | 'grey' | 'emerald-green' | 'soft-green' | 'soft-red' | 'status-green' | 'status-grey';
interface Props {
    label: string;
    /**
     * The tag's colour. A status pill uses `status-green` (active, running), `soft-red` (an error the
     * user must act on) or `status-grey` (paused, disabled, ended), with `pill` and `bold`.
     */
    backgroundColor?: Color;
    icon?: string;
    bold?: boolean;
    /** A fully rounded tag with more padding, e.g. for a row of chips. */
    pill?: boolean;
    /** `small`: 12px text and tight padding, e.g. a note inside a tile. */
    size?: 'default' | 'small';
}
declare const __VLS_export: import('vue').DefineComponent<Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<Props> & Readonly<{}>, {
    bold: boolean;
    size: "small" | "default";
    icon: string;
    backgroundColor: Color;
    pill: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const _default: typeof __VLS_export;
export default _default;
//# sourceMappingURL=GsTag.vue.d.ts.map