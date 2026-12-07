<script setup lang="ts">
import { useTranslate } from '@tolgee/vue'
import GsCopyButton from './GsCopyButton.vue'

const props = withDefaults(
  defineProps<{
    code: string
    title?: string
    variant?: 'dark' | 'light'
  }>(),
  { variant: 'dark' },
)

const { t } = useTranslate()

defineEmits<{
  (e: 'copied'): void
  (e: 'error', reason: unknown): void
}>()
</script>

<template>
  <div :class="['gs-code-block', `gs-code-block--${props.variant}`]">
    <div class="gs-code-block__header">
      <span v-if="props.title" class="gs-code-block__title">{{ props.title }}</span>
      <GsCopyButton
        class="gs-code-block__copy"
        :text="props.code"
        :label="t('copy')"
        size="small"
        @copied="$emit('copied')"
        @error="$emit('error', $event)"
      />
    </div>
    <pre class="gs-code-block__pre"><code>{{ props.code }}</code></pre>
  </div>
</template>

<style lang="scss" scoped>
.gs-code-block {
  --gs-code-block-bg: #1f2421;
  --gs-code-block-color: #dde8e1;
  --gs-code-block-radius: 10px;

  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;

  &--light {
    --gs-code-block-bg: #f4f3ee;
    --gs-code-block-color: var(--ui-black);
  }
}

.gs-code-block__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.gs-code-block__title {
  font-family: 'Cabin', sans-serif;
  font-size: 15px;
  font-weight: 600;
  color: var(--ui-black);
}

.gs-code-block__copy {
  margin-left: auto;
}

.gs-code-block__pre {
  margin: 0;
  padding: 14px;
  border-radius: var(--gs-code-block-radius);
  background-color: var(--gs-code-block-bg);
  color: var(--gs-code-block-color);
  font-family: ui-monospace, Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.5;
  white-space: pre;
  overflow-x: auto;
}
</style>
