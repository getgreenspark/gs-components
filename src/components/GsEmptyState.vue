<script setup lang="ts">
import type { GsEmptyStateTitleTag } from '@/helpers/interfaces'
import { slotHasContent } from '@/helpers/slotHasContent'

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
  /** Sits above the title, e.g. an icon or an image. */
  illustration?(): unknown
  /** A row of buttons or links under the text; it wraps on narrow screens. */
  actions?(): unknown
}>()
</script>

<template>
  <div class="gs-empty-state">
    <div v-if="slotHasContent($slots.illustration?.())" class="gs-empty-state__illustration">
      <slot name="illustration" />
    </div>
    <component :is="titleTag" class="gs-empty-state__title">{{ title }}</component>
    <p v-if="text" class="gs-empty-state__text">{{ text }}</p>
    <div v-if="slotHasContent($slots.actions?.())" class="gs-empty-state__actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.gs-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px;
  border-radius: 12px;
  background: #f5f5f3;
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
