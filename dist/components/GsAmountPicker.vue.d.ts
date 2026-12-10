import { Rule } from '../helpers/validation.ts';
export interface GsAmountPreset {
    value: number;
    label: string;
}
type __VLS_Props = {
    modelValue: number;
    presets: GsAmountPreset[];
    /** The question above the row; also the accessible name of the row. */
    label?: string;
    /** Text of the last segment, which opens the field. */
    otherLabel?: string;
    /** Shown while no amount is picked, unless the `empty` slot is used. */
    emptyText?: string;
    /** Accessible name of the field. Defaults to `label`. */
    inputLabel?: string;
    inputPlaceholder?: string;
    /** Text after the field, e.g. "trees". */
    unitLabel?: string;
    /** Step of the arrow keys. A typed amount off the step is the caller's to reject, by a rule. */
    step?: number;
    /** Lowest amount; one typed below it fails with a message and counts as no amount (0). */
    min?: number;
    /**
     * Highest amount; one typed above it fails with a message, after the caller's rules, and
     * counts as no amount (0).
     */
    max?: number;
    /**
     * Rules of the field, checked while it is open. The first message that fails shows under the
     * row, and a parent `v-form` is invalid while one fails.
     */
    rules?: Rule[];
    disabled?: boolean;
};
type __VLS_Slots = {
    /** Follows the label of each preset, e.g. an icon. */
    option?(props: {
        preset: GsAmountPreset;
        selected: boolean;
    }): unknown;
    /** The row under the segments while an amount is picked. */
    result?(props: {
        value: number;
    }): unknown;
    /** The row under the segments while no amount is picked. */
    empty?(): unknown;
    /** Sits at the end of the field, e.g. a total. */
    'field-aside'?(props: {
        value: number;
    }): unknown;
    /** Sits at the end of the label's row, e.g. a unit switch. */
    'label-aside'?(): unknown;
};
declare const __VLS_base: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    select: (payload: {
        source: "preset" | "custom";
        value: number;
    }) => any;
    "update:modelValue": (value: number) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onSelect?: ((payload: {
        source: "preset" | "custom";
        value: number;
    }) => any) | undefined;
    "onUpdate:modelValue"?: ((value: number) => any) | undefined;
}>, {
    label: string;
    disabled: boolean;
    rules: Rule[];
    max: number;
    min: number;
    step: number;
    otherLabel: string;
    emptyText: string;
    inputLabel: string;
    inputPlaceholder: string;
    unitLabel: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsAmountPicker.vue.d.ts.map