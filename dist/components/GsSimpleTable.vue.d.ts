import { SimpleTableColumn, SimpleTableItem } from '../helpers/interfaces';
interface SimpleTableProps {
    columns: SimpleTableColumn[];
    items: SimpleTableItem[];
    loading?: boolean;
    minHeight?: string;
    skeletonRowCount?: number;
    rowsClickable?: boolean;
}
declare const __VLS_template: () => {
    __VLS_Slots: {
        row?: (props: {
            item: SimpleTableItem;
        }) => any;
    } & {
        empty?: (props: {}) => any;
    };
    __VLS_RootEl: HTMLDivElement;
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import('vue').DefineComponent<SimpleTableProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "row-click": (item: SimpleTableItem) => any;
}, string, import('vue').PublicProps, Readonly<SimpleTableProps> & Readonly<{
    "onRow-click"?: ((item: SimpleTableItem) => any) | undefined;
}>, {
    loading: boolean;
    minHeight: string;
    skeletonRowCount: number;
    rowsClickable: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=GsSimpleTable.vue.d.ts.map