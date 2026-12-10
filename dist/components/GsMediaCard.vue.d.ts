type __VLS_Props = {
    title: string;
    imageSrc?: string;
    imageAlt?: string;
    /** Background of the band that holds the image and the title. */
    bandColor?: string;
    /** Draws a green ring around the card. */
    selected?: boolean;
    titleTag?: 'h2' | 'h3' | 'h4';
};
type __VLS_Slots = {
    /** Sits at the end of the title row, e.g. a link. */
    'title-action'?(): unknown;
    /** Sits in the band under the title row, e.g. an expandable description. */
    'media-extra'?(): unknown;
    /** The body of the card. */
    default?(): unknown;
    /** Sits at the bottom of the body, e.g. a row of tags. */
    footer?(): unknown;
};
declare const __VLS_base: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    imageSrc: string;
    imageAlt: string;
    bandColor: string;
    selected: boolean;
    titleTag: "h2" | "h3" | "h4";
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLElement>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsMediaCard.vue.d.ts.map