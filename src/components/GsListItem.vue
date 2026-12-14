<script setup lang="ts">
import { VIcon } from 'vuetify/components'
import { SlotBox } from '@/helpers/slotHasContent'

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

// The leading, tag, default and trailing wrappers are left out when their slot renders nothing, but a
// component always counts as content: put `v-if` on the `<template #slot>`.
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
    <SlotBox :nodes="$slots.leading?.()" class="gs-list-item__leading">
      <span v-if="icon" class="gs-list-item__icon" aria-hidden="true">
        <v-icon :icon="icon" size="22" />
      </span>
    </SlotBox>
    <div class="gs-list-item__content">
      <div class="gs-list-item__heading">
        <span class="gs-list-item__title">
          <slot name="title">{{ title }}</slot>
        </span>
        <SlotBox :nodes="$slots.tag?.()" class="gs-list-item__tag" />
      </div>
      <SlotBox :nodes="$slots.default?.()" class="gs-list-item__meta" />
    </div>
    <SlotBox :nodes="$slots.trailing?.()" class="gs-list-item__trailing" />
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

// Above a stretched title button, so a tag's tooltip keeps its hover.
.gs-list-item__tag {
  position: relative;
  z-index: 1;
  display: flex;
}

.gs-list-item__meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 14px;
  line-height: 20px;
  color: var(--grey-scale-90);
}

// Links, buttons and tooltips in the meta lines sit above a stretched title button and keep their own
// clicks and hover; the rest of a meta line still opens the row.
.gs-list-item__meta :deep(:is(a[href], button, input, [role='button'], [tabindex], .gs-tooltip)) {
  position: relative;
  z-index: 1;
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
