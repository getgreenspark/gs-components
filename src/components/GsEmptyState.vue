<script setup lang="ts">
import type { GsEmptyStateTitleTag } from '@/helpers/interfaces'
import { SlotNodes, slotHasContent } from '@/helpers/slotHasContent'

defineOptions({ name: 'GsEmptyState' })

withDefaults(
  defineProps<{
    title: string
    text?: string
    titleTag?: GsEmptyStateTitleTag
  }>(),
  { text: undefined, titleTag: 'h3' },
)

defineSlots<{
  /**
   * Sits above the title, e.g. an icon or an image. The wrapper is left out when the slot renders
   * nothing, but a component always counts as content: put `v-if` on `<template #illustration>`.
   */
  illustration?(): unknown
  /**
   * A row of buttons or links under the text; it wraps on narrow screens. The wrapper is left out when
   * the slot renders nothing, but a component always counts as content: put `v-if` on `<template #actions>`.
   */
  actions?(): unknown
}>()
</script>

<template>
  <div class="gs-empty-state">
    <template v-for="(illustration, index) in [$slots.illustration?.()]" :key="index">
      <div v-if="slotHasContent(illustration)" class="gs-empty-state__illustration">
        <SlotNodes :nodes="illustration" />
      </div>
    </template>
    <component :is="titleTag" class="gs-empty-state__title">{{ title }}</component>
    <p v-if="text" class="gs-empty-state__text">{{ text }}</p>
    <template v-for="(actions, index) in [$slots.actions?.()]" :key="index">
      <div v-if="slotHasContent(actions)" class="gs-empty-state__actions">
        <SlotNodes :nodes="actions" />
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.gs-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px;
  border-radius: var(--border-radius-big);
  background: var(--gray-light-F1);
  font-family: 'Cabin', sans-serif;
  text-align: center;
}

.gs-empty-state__illustration {
  margin-bottom: 16px;
}

.gs-empty-state__title {
  margin: 0;
  color: #212121;
  font-size: 18px;
  font-weight: 700;
}

.gs-empty-state__text {
  max-width: 480px;
  margin: 8px 0 0;
  color: #595959;
  font-size: 15px;
}

.gs-empty-state__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 20px;
}
</style>
