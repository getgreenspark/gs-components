export interface OverflowMenuItem {
    key: string;
    label: string;
    /** A second, smaller line under the label, e.g. the ID a Copy item copies. */
    description?: string;
    icon?: string;
    /** A destructive action: drawn in red and set apart from the items above it by a line. */
    danger?: boolean;
    /** Copies this text instead of emitting `select`: the item confirms in place and the menu stays open. */
    copyText?: string;
}
type __VLS_Props = {
    items: OverflowMenuItem[];
    /** The accessible name of the button and of the menu, e.g. "More actions for Fern & Field". */
    label: string;
    /** `plain`: a borderless 36px button, for rows. `outlined`: a bordered 48px button beside other buttons. */
    variant?: "plain" | "outlined";
    icon?: string;
    disabled?: boolean;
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
    disabled: boolean;
    icon: string;
    variant: "outlined" | "plain";
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
//# sourceMappingURL=GsOverflowMenu.vue.d.ts.map