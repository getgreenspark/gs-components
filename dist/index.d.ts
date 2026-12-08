import { default as GsAlertBar } from './components/GsAlertBar.vue';
import { default as GsButton } from './components/GsButton.vue';
import { default as GsFilter, GsFilterCategory } from './components/GsFilter.vue';
import { default as GsTabs, TabItem } from './components/GsTabs.vue';
import { default as GsTag } from './components/GsTag.vue';
import { default as GsDivider } from './components/GsDivider.vue';
import { default as GsInput } from './components/GsInput.vue';
import { default as GsDateInput } from './components/GsDateInput.vue';
import { RulesMixin } from './helpers/RulesMixin';
import { default as GsActionButton, ActionButtonItem } from './components/GsActionButton.vue';
import { default as GsActionCard } from './components/GsActionCard.vue';
import { default as GsTooltip } from './components/GsTooltip.vue';
import { default as GsPresetInput } from './components/GsPresetInput.vue';
import { default as GsSimpleTable } from './components/GsSimpleTable.vue';
import { SimpleTableColumn, SimpleTableItem, GsLayoutCardContentGap, GsLayoutCardPadding, GsLayoutCardTitleSize, GsLayoutCardTitleTag, GsLayoutCardVariant } from './helpers/interfaces';
import { default as GsLayoutCard } from './components/GsLayoutCard.vue';
declare module 'vue' {
    interface GlobalComponents {
        GsButton: (typeof import('./components/GsButton.vue'))['default'];
        GsAlertBar: (typeof import('./components/GsAlertBar.vue'))['default'];
        GsFilter: (typeof import('./components/GsFilter.vue'))['default'];
        GsTabs: (typeof import('./components/GsTabs.vue'))['default'];
        GsTag: (typeof import('./components/GsTag.vue'))['default'];
        GsDivider: (typeof import('./components/GsDivider.vue'))['default'];
        GsInput: (typeof import('./components/GsInput.vue'))['default'];
        GsDateInput: (typeof import('./components/GsDateInput.vue'))['default'];
        RulesMixin: (typeof import('./helpers/RulesMixin.ts'))['RulesMixin'];
        GsActionButton: (typeof import('./components/GsActionButton.vue'))['default'];
        GsActionCard: (typeof import('./components/GsActionCard.vue'))['default'];
        GsTooltip: (typeof import('./components/GsTooltip.vue'))['default'];
        GsPresetInput: (typeof import('./components/GsPresetInput.vue'))['default'];
        GsSimpleTable: (typeof import('./components/GsSimpleTable.vue'))['default'];
        GsLayoutCard: (typeof import('./components/GsLayoutCard.vue'))['default'];
    }
}
export { GsButton, GsAlertBar, GsFilter, type GsFilterCategory, GsTabs, type TabItem, GsTag, GsDivider, GsInput, GsDateInput, RulesMixin, GsActionButton, type ActionButtonItem, GsActionCard, GsTooltip, GsPresetInput, GsSimpleTable, type SimpleTableColumn, type SimpleTableItem, GsLayoutCard, type GsLayoutCardVariant, type GsLayoutCardTitleTag, type GsLayoutCardTitleSize, type GsLayoutCardContentGap, type GsLayoutCardPadding, };
declare const GsComponents: {
    install(app: {
        component: (name: string, component: unknown) => unknown;
    }): void;
};
export default GsComponents;
//# sourceMappingURL=index.d.ts.map