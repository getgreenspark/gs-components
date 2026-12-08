import { GsLayoutCardContentGap, GsLayoutCardPadding, GsLayoutCardTitleSize, GsLayoutCardTitleTag, GsLayoutCardVariant } from '../helpers/interfaces';
type __VLS_Props = {
    title?: string;
    description?: string;
    titleTag?: GsLayoutCardTitleTag;
    titleSize?: GsLayoutCardTitleSize;
    variant?: GsLayoutCardVariant;
    padding?: GsLayoutCardPadding;
    flushOnMobile?: boolean;
    stretch?: boolean;
    contentGap?: GsLayoutCardContentGap;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        header?: (props: {}) => any;
    } & {
        actions?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    } & {
        footer?: (props: {}) => any;
    };
    __VLS_RootEl: HTMLElement;
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    variant: GsLayoutCardVariant;
    titleTag: GsLayoutCardTitleTag;
    padding: GsLayoutCardPadding;
    titleSize: GsLayoutCardTitleSize;
    flushOnMobile: boolean;
    stretch: boolean;
    contentGap: GsLayoutCardContentGap;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLElement>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsLayoutCard.vue.d.ts.map