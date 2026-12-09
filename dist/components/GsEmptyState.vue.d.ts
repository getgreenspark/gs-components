import { GsEmptyStateTitleTag } from '../helpers/interfaces';
type __VLS_Props = {
    title: string;
    text?: string;
    titleTag?: GsEmptyStateTitleTag;
};
type __VLS_Slots = {
    /**
     * Sits above the title, e.g. an icon or an image. The wrapper is left out when the slot renders
     * nothing, but a component always counts as content: put `v-if` on `<template #illustration>`.
     */
    illustration?(): unknown;
    /**
     * A row of buttons or links under the text; it wraps on narrow screens. The wrapper is left out when
     * the slot renders nothing, but a component always counts as content: put `v-if` on `<template #actions>`.
     */
    actions?(): unknown;
};
declare const __VLS_base: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    text: string;
    titleTag: GsEmptyStateTitleTag;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsEmptyState.vue.d.ts.map