import { GsTagStatus } from '../helpers/interfaces';
type Color = 'beige' | 'black' | 'pastel-green' | 'grey' | 'emerald-green' | 'soft-green' | 'soft-red';
interface Props {
    label: string;
    /** The tag's colour. Ignored when `status` is set. */
    backgroundColor?: Color;
    /**
     * A status pill: sets the colour, the pill shape and bold text together, so a status looks the same
     * everywhere. `active` (running), `error` (the user must act on it), `inactive` (paused, disabled, ended).
     */
    status?: GsTagStatus;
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
    status: GsTagStatus;
    backgroundColor: Color;
    pill: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const _default: typeof __VLS_export;
export default _default;
//# sourceMappingURL=GsTag.vue.d.ts.map