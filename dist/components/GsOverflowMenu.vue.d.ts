import { GsOverflowMenuItem } from '../helpers/interfaces';
type __VLS_Props = {
    items: GsOverflowMenuItem[];
    /** The accessible name of the button and of the menu, e.g. "More actions for Fern & Field". */
    label: string;
    /** `plain`: a borderless 36px button, for rows. `outlined`: a bordered 48px button beside other buttons. */
    variant?: 'plain' | 'outlined';
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    select: (key: string) => any;
    copied: (key: string) => any;
    "copy-error": (key: string, reason: unknown) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onSelect?: ((key: string) => any) | undefined;
    onCopied?: ((key: string) => any) | undefined;
    "onCopy-error"?: ((key: string, reason: unknown) => any) | undefined;
}>, {
    variant: "outlined" | "plain";
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const _default: typeof __VLS_export;
export default _default;
//# sourceMappingURL=GsOverflowMenu.vue.d.ts.map