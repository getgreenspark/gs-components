interface Props {
    padding: string;
    width?: string;
    height?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    ariaLabel?: string;
    selected?: boolean;
    /** `outlined`: a 2px grey border, 8px corners, green text on hover. `tile`: an off-white tile with the app's 8px corners that keeps its text colour on hover. */
    variant?: 'outlined' | 'tile';
    /** `danger` draws the border red, e.g. for something that needs the user's attention. */
    tone?: 'default' | 'danger';
}
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
    __VLS_RootEl: HTMLDivElement;
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import('vue').DefineComponent<Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    click: (event: MouseEvent | KeyboardEvent) => any;
}, string, import('vue').PublicProps, Readonly<Props> & Readonly<{
    onClick?: ((event: MouseEvent | KeyboardEvent) => any) | undefined;
}>, {
    fullWidth: boolean;
    disabled: boolean;
    width: string;
    variant: "outlined" | "tile";
    height: string;
    selected: boolean;
    tone: "default" | "danger";
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsActionCard.vue.d.ts.map