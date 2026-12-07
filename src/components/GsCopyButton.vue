<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { VIcon } from 'vuetify/components'
import { useTranslate } from '@tolgee/vue'

const COPIED_MS = 2000

const props = withDefaults(
  defineProps<{
    text: string
    label?: string
    size?: 'small' | 'large'
    disabled?: boolean
  }>(),
  { disabled: false },
)

const emit = defineEmits<{
  (e: 'copied'): void
  (e: 'error', reason: unknown): void
}>()

const { t } = useTranslate()

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const isDisabled = computed(() => props.disabled || props.text === '')
const text = computed(() => (copied.value ? t.value('copied') : (props.label ?? t.value('copy'))))

async function copy() {
  if (isDisabled.value) return
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard API is not available')
    await navigator.clipboard.writeText(props.text)
  } catch (reason) {
    emit('error', reason)
    return
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), COPIED_MS)
  emit('copied')
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <button
    type="button"
    :class="[
      'gs-copy-button',
      props.size && `gs-copy-button--${props.size}`,
      { 'gs-copy-button--icon-only': !props.label, 'gs-copy-button--copied': copied },
    ]"
    :disabled="isDisabled"
    :aria-label="props.label ? undefined : text"
    @click="copy"
  >
    <v-icon class="gs-copy-button__icon" aria-hidden="true">
      {{ copied ? 'mdi-check' : 'mdi-content-copy' }}
    </v-icon>
    <span v-if="props.label" class="gs-copy-button__label">{{ text }}</span>
    <span class="gs-copy-button__status" role="status" aria-live="polite">
      {{ copied ? t('copied') : '' }}
    </span>
  </button>
</template>

<style lang="scss" scoped>
.gs-copy-button {
  --gs-copy-button-bg: var(--ui-white);
  --gs-copy-button-color: var(--ui-black);
  --gs-copy-button-border: var(--gray-light-CD);
  --gs-copy-button-copied-color: var(--ui-green);
  --gs-copy-button-height: 34px;
  --gs-copy-button-font-size: 14px;
  --gs-copy-button-icon-size: 16px;

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: var(--gs-copy-button-height);
  padding: 0 12px;
  border: 1px solid var(--gs-copy-button-border);
  border-radius: 8px;
  background-color: var(--gs-copy-button-bg);
  color: var(--gs-copy-button-color);
  font-family: 'Cabin', sans-serif;
  font-size: var(--gs-copy-button-font-size);
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;

  &--small {
    --gs-copy-button-height: 28px;
    --gs-copy-button-font-size: 13px;
    --gs-copy-button-icon-size: 14px;
  }

  &--large {
    --gs-copy-button-height: 44px;
    --gs-copy-button-font-size: 16px;
    --gs-copy-button-icon-size: 20px;
  }

  &--icon-only {
    width: var(--gs-copy-button-height);
    padding: 0;
  }

  &--copied {
    color: var(--gs-copy-button-copied-color);
  }

  &:hover:not(:disabled) {
    border-color: var(--gs-copy-button-copied-color);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid var(--ui-green);
    outline-offset: 2px;
  }
}

.gs-copy-button__icon {
  font-size: var(--gs-copy-button-icon-size);
  color: inherit;
}

// Announced to screen readers only; the visible label already shows the state.
.gs-copy-button__status {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}
</style>
