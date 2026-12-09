type __VLS_Props = {
    title?: string;
    /** An icon in a soft green circle at the start, unless the `leading` slot replaces it. */
    icon?: string;
    /** A green border on hover, for a row that opens something. */
    interactive?: boolean;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        leading?: (props: {}) => any;
    } & {
        title?: (props: {}) => any;
    } & {
        tag?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    } & {
        trailing?: (props: {}) => any;
    };
    __VLS_RootEl: HTMLDivElement;
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    title: string;
    icon: string;
    interactive: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsListItem.vue.d.ts.map