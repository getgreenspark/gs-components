<script setup lang="ts">
import { VIcon } from 'vuetify/components'
import { SlotNodes, slotHasContent } from '@/helpers/slotHasContent'

defineOptions({ name: 'GsListItem' })

withDefaults(
  defineProps<{
    title?: string
    /** An icon in a soft green circle at the start, unless the `leading` slot replaces it. */
    icon?: string
    /** A green border on hover, for a row that opens something. */
    interactive?: boolean
  }>(),
  { title: undefined, icon: undefined, interactive: false },
)

// The leading, default and trailing wrappers are left out when their slot renders nothing, but a component
// always counts as content: put `v-if` on the `<template #slot>`.
defineSlots<{
  /** Replaces the icon at the start, e.g. a logo. */
  leading?(): unknown
  /** Replaces the title text, e.g. with a button that opens the row. */
  title?(): unknown
  /** Beside the title, e.g. a status tag. */
  tag?(): unknown
  /** Meta lines under the title. */
  default?(): unknown
  /** At the end of the row: pills, switches and a menu. */
  trailing?(): unknown
}>()
</script>

<template>
  <div :class="['gs-list-item', { 'gs-list-item--interactive': interactive }]">
    <template v-for="(leading, index) in [$slots.leading?.()]" :key="index">
      <div v-if="slotHasContent(leading) || icon" class="gs-list-item__leading">
        <SlotNodes v-if="slotHasContent(leading)" :nodes="leading" />
        <span v-else class="gs-list-item__icon" aria-hidden="true">
          <v-icon :icon="icon" size="22" />
        </span>
      </div>
    </template>
    <div class="gs-list-item__content">
      <div class="gs-list-item__heading">
        <span class="gs-list-item__title">
          <slot name="title">{{ title }}</slot>
        </span>
        <slot name="tag" />
      </div>
      <template v-for="(meta, index) in [$slots.default?.()]" :key="index">
        <div v-if="slotHasContent(meta)" class="gs-list-item__meta">
          <SlotNodes :nodes="meta" />
        </div>
      </template>
    </div>
    <template v-for="(trailing, index) in [$slots.trailing?.()]" :key="index">
      <div v-if="slotHasContent(trailing)" class="gs-list-item__trailing">
        <SlotNodes :nodes="trailing" />
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.gs-list-item {
  // Relative, so a button in the title slot can stretch its click area over the row.
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 14px;
  padding: 16px;
  border: 1px solid var(--gray-light-E4);
  border-radius: var(--border-radius-big);
  background: var(--ui-white);
  color: var(--ui-black);
  font-family: 'Cabin', sans-serif;
  transition: border-color 0.2s ease-in-out;

  &--interactive:hover {
    border-color: var(--ui-green);
  }
}

.gs-list-item__leading {
  display: flex;
  flex-shrink: 0;
}

.gs-list-item__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--ui-green-soft);
  color: var(--ui-green);
}

.gs-list-item__content {
  display: flex;
  // The trailing controls wrap under the text only when the row is too narrow for both.
  flex: 1 1 200px;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.gs-list-item__heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
}

.gs-list-item__title {
  min-width: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 22px;
  overflow-wrap: anywhere;
}

.gs-list-item__meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 14px;
  line-height: 20px;
  color: var(--grey-scale-90);
}

// Above a stretched title button, so the controls here keep their own clicks.
.gs-list-item__trailing {
  position: relative;
  z-index: 1;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}
</style>
