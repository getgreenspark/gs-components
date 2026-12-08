<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { VIcon } from 'vuetify/components'
import { useTranslate } from '@tolgee/vue'

const RESET_MS = 2000

type CopyState = 'idle' | 'copied' | 'failed'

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

const state = ref<CopyState>('idle')
let timer: ReturnType<typeof setTimeout> | undefined
let unmounted = false

const isDisabled = computed(() => props.disabled || props.text === '')
// An empty label counts as no label, so the button always has an accessible name.
const iconOnly = computed(() => !props.label)
// Every state's text sits in one grid cell, so the button keeps the width of the widest one.
const labels = computed<Record<CopyState, string>>(() => ({
  idle: props.label || t.value('copy'),
  copied: t.value('copied'),
  failed: t.value('copy_failed'),
}))
const icon = computed(
  () =>
    ({ idle: 'mdi-content-copy', copied: 'mdi-check', failed: 'mdi-alert-circle-outline' })[
      state.value
    ],
)

function show(next: CopyState) {
  state.value = next
  clearTimeout(timer)
  timer = setTimeout(() => (state.value = 'idle'), RESET_MS)
}

async function copy() {
  if (isDisabled.value) return
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard API is not available')
    await navigator.clipboard.writeText(props.text)
  } catch (reason) {
    if (unmounted) return
    show('failed')
    emit('error', reason)
    return
  }
  if (unmounted) return
  show('copied')
  emit('copied')
}

onBeforeUnmount(() => {
  unmounted = true
  clearTimeout(timer)
})
</script>

<template>
  <button
    type="button"
    :class="[
      'gs-copy-button',
      props.size && `gs-copy-button--${props.size}`,
      `gs-copy-button--${state}`,
      { 'gs-copy-button--icon-only': iconOnly },
    ]"
    :disabled="isDisabled"
    :aria-label="iconOnly ? t('copy') : undefined"
    @click="copy"
  >
    <v-icon class="gs-copy-button__icon" aria-hidden="true">{{ icon }}</v-icon>
    <span v-if="!iconOnly" class="gs-copy-button__label">
      <span
        v-for="(labelText, labelState) in labels"
        :key="labelState"
        :class="[
          'gs-copy-button__label-text',
          { 'gs-copy-button__label-text--current': labelState === state },
        ]"
        >{{ labelText }}</span
      >
    </span>
    <span class="gs-copy-button__status" role="status" aria-live="polite">
      {{ state === 'idle' ? '' : labels[state] }}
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

  &--failed {
    color: var(--ui-red);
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

.gs-copy-button__label {
  display: inline-grid;
}

.gs-copy-button__label-text {
  grid-area: 1 / 1;
  visibility: hidden;

  &--current {
    visibility: visible;
  }
}

.gs-copy-button__icon {
  font-size: var(--gs-copy-button-icon-size);
  color: inherit;
}

// Announces the copy result to screen readers; the button's name stays the same.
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
