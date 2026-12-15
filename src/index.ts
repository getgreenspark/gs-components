import './assets/style/variables.css'

import GsAlertBar from './components/GsAlertBar.vue'
import GsButton from './components/GsButton.vue'
import GsCopyButton from './components/GsCopyButton.vue'
import GsCodeBlock from './components/GsCodeBlock.vue'
import GsColorPicker, { type GsColorMode } from './components/GsColorPicker.vue'
import GsAmountPicker, { type GsAmountPreset } from './components/GsAmountPicker.vue'
import GsMediaCard from './components/GsMediaCard.vue'
import GsSideSheet from './components/GsSideSheet.vue'
import GsEmptyState from './components/GsEmptyState.vue'
import GsFilter, { type GsFilterCategory } from './components/GsFilter.vue'
import GsTabs, { type TabItem } from './components/GsTabs.vue'
import GsTag from './components/GsTag.vue'
import GsSelect from './components/GsSelect.vue'
import GsDivider from './components/GsDivider.vue'
import GsInput from './components/GsInput.vue'
import GsDateInput from './components/GsDateInput.vue'
import { RulesMixin } from './helpers/RulesMixin'
import GsActionButton from './components/GsActionButton.vue'
import type { ActionButtonItem } from './components/GsActionButton.vue'
import GsActionCard from './components/GsActionCard.vue'
import GsTooltip from './components/GsTooltip.vue'
import GsOverflowMenu from './components/GsOverflowMenu.vue'
import GsListItem from './components/GsListItem.vue'
import GsPresetInput from './components/GsPresetInput.vue'
import GsSimpleTable from './components/GsSimpleTable.vue'
import type { SimpleTableColumn, SimpleTableItem } from './helpers/interfaces'
import GsLayoutCard from './components/GsLayoutCard.vue'
import type {
  GsEmptyStateTitleTag,
  GsOverflowMenuItem,
  GsTagStatus,
  GsLayoutCardContentGap,
  GsLayoutCardPadding,
  GsLayoutCardTitleSize,
  GsLayoutCardTitleTag,
  GsLayoutCardVariant,
} from './helpers/interfaces'

declare module 'vue' {
  export interface GlobalComponents {
    GsButton: (typeof import('./components/GsButton.vue'))['default']
    GsAlertBar: (typeof import('./components/GsAlertBar.vue'))['default']
    GsCopyButton: (typeof import('./components/GsCopyButton.vue'))['default']
    GsCodeBlock: (typeof import('./components/GsCodeBlock.vue'))['default']
    GsColorPicker: (typeof import('./components/GsColorPicker.vue'))['default']
    GsFilter: (typeof import('./components/GsFilter.vue'))['default']
    GsMediaCard: (typeof import('./components/GsMediaCard.vue'))['default']
    GsAmountPicker: (typeof import('./components/GsAmountPicker.vue'))['default']
    GsSideSheet: (typeof import('./components/GsSideSheet.vue'))['default']
    GsEmptyState: (typeof import('./components/GsEmptyState.vue'))['default']
    GsTabs: (typeof import('./components/GsTabs.vue'))['default']
    GsTag: (typeof import('./components/GsTag.vue'))['default']
    // GsSelect passes every prop, event and slot through to v-select, so it is typed as one.
    GsSelect: (typeof import('vuetify/components'))['VSelect']
    GsDivider: (typeof import('./components/GsDivider.vue'))['default']
    GsInput: (typeof import('./components/GsInput.vue'))['default']
    GsDateInput: (typeof import('./components/GsDateInput.vue'))['default']
    RulesMixin: (typeof import('./helpers/RulesMixin.ts'))['RulesMixin']
    GsActionButton: (typeof import('./components/GsActionButton.vue'))['default']
    GsActionCard: (typeof import('./components/GsActionCard.vue'))['default']
    GsTooltip: (typeof import('./components/GsTooltip.vue'))['default']
    GsOverflowMenu: (typeof import('./components/GsOverflowMenu.vue'))['default']
    GsListItem: (typeof import('./components/GsListItem.vue'))['default']
    GsPresetInput: (typeof import('./components/GsPresetInput.vue'))['default']
    GsSimpleTable: (typeof import('./components/GsSimpleTable.vue'))['default']
    GsLayoutCard: (typeof import('./components/GsLayoutCard.vue'))['default']
  }
}

export {
  GsButton,
  GsAlertBar,
  GsFilter,
  type GsFilterCategory,
  GsMediaCard,
  GsAmountPicker,
  type GsAmountPreset,
  GsSideSheet,
  GsEmptyState,
  type GsEmptyStateTitleTag,
  GsCopyButton,
  GsCodeBlock,
  GsColorPicker,
  type GsColorMode,
  GsTabs,
  type TabItem,
  GsTag,
  GsSelect,
  GsDivider,
  GsInput,
  GsDateInput,
  RulesMixin,
  GsActionButton,
  type ActionButtonItem,
  GsActionCard,
  GsTooltip,
  GsOverflowMenu,
  type GsOverflowMenuItem,
  type GsTagStatus,
  GsListItem,
  GsPresetInput,
  GsSimpleTable,
  type SimpleTableColumn,
  type SimpleTableItem,
  GsLayoutCard,
  type GsLayoutCardVariant,
  type GsLayoutCardTitleTag,
  type GsLayoutCardTitleSize,
  type GsLayoutCardContentGap,
  type GsLayoutCardPadding,
}

const components = {
  GsButton,
  GsAlertBar,
  GsFilter,
  GsMediaCard,
  GsAmountPicker,
  GsSideSheet,
  GsEmptyState,
  GsCopyButton,
  GsCodeBlock,
  GsColorPicker,
  GsTabs,
  GsTag,
  GsSelect,
  GsDivider,
  GsInput,
  GsDateInput,
  RulesMixin,
  GsActionButton,
  GsActionCard,
  GsTooltip,
  GsOverflowMenu,
  GsListItem,
  GsPresetInput,
  GsSimpleTable,
  GsLayoutCard,
}

const GsComponents = {
  // App is loosely typed so consumers resolve against their own vue peer,
  // avoiding Plugin identity mismatches when the library is file-linked.
  // It installs no plugin: the app brings its own Vuetify, and the components translate their strings
  // with the library's own Tolgee instance, so an app's own Tolgee stays its own.
  install(app: { component: (name: string, component: unknown) => unknown }) {
    for (const [name, component] of Object.entries(components)) {
      app.component(name, component)
    }
  },
}

export default GsComponents
