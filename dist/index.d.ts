import { default as GsAlertBar } from './components/GsAlertBar.vue';
import { default as GsButton } from './components/GsButton.vue';
import { default as GsCopyButton } from './components/GsCopyButton.vue';
import { default as GsCodeBlock } from './components/GsCodeBlock.vue';
import { default as GsColorPicker, GsColorMode } from './components/GsColorPicker.vue';
import { default as GsAmountPicker, GsAmountPreset } from './components/GsAmountPicker.vue';
import { default as GsMediaCard } from './components/GsMediaCard.vue';
import { default as GsSideSheet } from './components/GsSideSheet.vue';
import { default as GsEmptyState } from './components/GsEmptyState.vue';
import { default as GsFilter, GsFilterCategory } from './components/GsFilter.vue';
import { default as GsTabs, TabItem } from './components/GsTabs.vue';
import { default as GsTag } from './components/GsTag.vue';
import { default as GsSelect } from './components/GsSelect.vue';
import { default as GsDivider } from './components/GsDivider.vue';
import { default as GsInput } from './components/GsInput.vue';
import { default as GsDateInput } from './components/GsDateInput.vue';
import { RulesMixin } from './helpers/RulesMixin';
import { default as GsActionButton, ActionButtonItem } from './components/GsActionButton.vue';
import { default as GsActionCard } from './components/GsActionCard.vue';
import { default as GsTooltip } from './components/GsTooltip.vue';
import { default as GsOverflowMenu } from './components/GsOverflowMenu.vue';
import { default as GsListItem } from './components/GsListItem.vue';
import { default as GsPresetInput } from './components/GsPresetInput.vue';
import { default as GsSimpleTable } from './components/GsSimpleTable.vue';
import { SimpleTableColumn, SimpleTableItem, GsEmptyStateTitleTag, GsOverflowMenuItem, GsTagStatus, GsLayoutCardContentGap, GsLayoutCardPadding, GsLayoutCardTitleSize, GsLayoutCardTitleTag, GsLayoutCardVariant } from './helpers/interfaces';
import { default as GsLayoutCard } from './components/GsLayoutCard.vue';
declare module 'vue' {
    interface GlobalComponents {
        GsButton: (typeof import('./components/GsButton.vue'))['default'];
        GsAlertBar: (typeof import('./components/GsAlertBar.vue'))['default'];
        GsCopyButton: (typeof import('./components/GsCopyButton.vue'))['default'];
        GsCodeBlock: (typeof import('./components/GsCodeBlock.vue'))['default'];
        GsColorPicker: (typeof import('./components/GsColorPicker.vue'))['default'];
        GsFilter: (typeof import('./components/GsFilter.vue'))['default'];
        GsMediaCard: (typeof import('./components/GsMediaCard.vue'))['default'];
        GsAmountPicker: (typeof import('./components/GsAmountPicker.vue'))['default'];
        GsSideSheet: (typeof import('./components/GsSideSheet.vue'))['default'];
        GsEmptyState: (typeof import('./components/GsEmptyState.vue'))['default'];
        GsTabs: (typeof import('./components/GsTabs.vue'))['default'];
        GsTag: (typeof import('./components/GsTag.vue'))['default'];
        GsSelect: (typeof import('vuetify/components'))['VSelect'];
        GsDivider: (typeof import('./components/GsDivider.vue'))['default'];
        GsInput: (typeof import('./components/GsInput.vue'))['default'];
        GsDateInput: (typeof import('./components/GsDateInput.vue'))['default'];
        RulesMixin: (typeof import('./helpers/RulesMixin.ts'))['RulesMixin'];
        GsActionButton: (typeof import('./components/GsActionButton.vue'))['default'];
        GsActionCard: (typeof import('./components/GsActionCard.vue'))['default'];
        GsTooltip: (typeof import('./components/GsTooltip.vue'))['default'];
        GsOverflowMenu: (typeof import('./components/GsOverflowMenu.vue'))['default'];
        GsListItem: (typeof import('./components/GsListItem.vue'))['default'];
        GsPresetInput: (typeof import('./components/GsPresetInput.vue'))['default'];
        GsSimpleTable: (typeof import('./components/GsSimpleTable.vue'))['default'];
        GsLayoutCard: (typeof import('./components/GsLayoutCard.vue'))['default'];
    }
}
export { GsButton, GsAlertBar, GsFilter, type GsFilterCategory, GsMediaCard, GsAmountPicker, type GsAmountPreset, GsSideSheet, GsEmptyState, type GsEmptyStateTitleTag, GsCopyButton, GsCodeBlock, GsColorPicker, type GsColorMode, GsTabs, type TabItem, GsTag, GsSelect, GsDivider, GsInput, GsDateInput, RulesMixin, GsActionButton, type ActionButtonItem, GsActionCard, GsTooltip, GsOverflowMenu, type GsOverflowMenuItem, type GsTagStatus, GsListItem, GsPresetInput, GsSimpleTable, type SimpleTableColumn, type SimpleTableItem, GsLayoutCard, type GsLayoutCardVariant, type GsLayoutCardTitleTag, type GsLayoutCardTitleSize, type GsLayoutCardContentGap, type GsLayoutCardPadding, };
declare const GsComponents: {
    install(app: {
        component: (name: string, component: unknown) => unknown;
    }): void;
};
export default GsComponents;
//# sourceMappingURL=index.d.ts.map