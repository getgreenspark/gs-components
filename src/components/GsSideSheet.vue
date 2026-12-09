<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, useSlots, watch } from 'vue'
import { VIcon } from 'vuetify/components'
import { useTranslate } from '@tolgee/vue'

defineOptions({ name: 'GsSideSheet', inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    /** Whether the sheet is open (`v-model`). */
    modelValue: boolean
    /** A number is read as pixels. Under 600px wide the sheet always fills the screen. */
    width?: number | string
    title?: string
    /** The dialog's name when there is no `title`, or when the `header` slot replaces it. */
    ariaLabel?: string
    /** Accessible name of the close button. */
    closeLabel?: string
  }>(),
  { width: 760, title: undefined, ariaLabel: undefined, closeLabel: undefined },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'close'): void
}>()

defineSlots<{
  /** Replaces the title; the close button stays at the end of the row. */
  header?(props: { close: () => void }): unknown
  /** The scrolling body. */
  default?(): unknown
  /** Sticks to the bottom of the sheet, e.g. a row of buttons. */
  footer?(): unknown
}>()

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [contenteditable="true"], [tabindex]:not([tabindex="-1"])'

const { t } = useTranslate()
const slots = useSlots()
const titleId = useId()
const panel = ref<HTMLElement | null>(null)

const cssWidth = computed(() =>
  typeof props.width === 'number' ? `${props.width}px` : props.width,
)
// With a header slot the title is not rendered, so it can only name the dialog as a plain label.
const labelledBy = computed(() =>
  props.title && !props.ariaLabel && !slots.header ? titleId : undefined,
)
const label = computed(() => props.ariaLabel ?? (labelledBy.value ? undefined : props.title))

let opener: HTMLElement | null = null
let unlockScroll: (() => void) | undefined

function close() {
  emit('update:modelValue', false)
  emit('close')
}

function lockScroll() {
  const { style } = document.body
  const previous = { overflow: style.overflow, paddingRight: style.paddingRight }
  const scrollbar = window.innerWidth - document.documentElement.clientWidth
  if (scrollbar > 0) {
    const padding = parseFloat(getComputedStyle(document.body).paddingRight) || 0
    style.paddingRight = `${padding + scrollbar}px`
  }
  style.overflow = 'hidden'
  unlockScroll = () => {
    style.overflow = previous.overflow
    style.paddingRight = previous.paddingRight
    unlockScroll = undefined
  }
}

function release() {
  unlockScroll?.()
  if (opener?.isConnected) opener.focus()
  opener = null
}

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
      lockScroll()
      await nextTick()
      panel.value?.focus()
    } else {
      release()
    }
  },
  { immediate: true },
)

onBeforeUnmount(release)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && !event.defaultPrevented) {
    event.stopPropagation()
    close()
    return
  }
  if (event.key !== 'Tab' || !panel.value) return

  // Focus wraps inside the sheet; the panel itself counts as the position before the first control.
  const focusable = Array.from(panel.value.querySelectorAll<HTMLElement>(FOCUSABLE))
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  const active = document.activeElement
  if (!first || !last) {
    event.preventDefault()
    panel.value.focus()
  } else if (event.shiftKey && (active === first || active === panel.value)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="gs-side-sheet-scrim">
      <div v-if="modelValue" class="gs-side-sheet__scrim" aria-hidden="true" @click="close" />
    </Transition>
    <Transition name="gs-side-sheet">
      <aside
        v-if="modelValue"
        ref="panel"
        v-bind="$attrs"
        class="gs-side-sheet"
        :style="{ '--gs-side-sheet-width': cssWidth }"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="labelledBy"
        :aria-label="label"
        tabindex="-1"
        @keydown="onKeydown"
      >
        <div class="gs-side-sheet__header">
          <div class="gs-side-sheet__heading">
            <slot name="header" :close="close">
              <h2 v-if="title" :id="titleId" class="gs-side-sheet__title">{{ title }}</h2>
            </slot>
          </div>
          <button
            type="button"
            class="gs-side-sheet__close"
            :aria-label="closeLabel || t('close')"
            @click="close"
          >
            <v-icon aria-hidden="true">mdi-close</v-icon>
          </button>
        </div>
        <div class="gs-side-sheet__body">
          <slot />
        </div>
        <div v-if="$slots.footer" class="gs-side-sheet__footer">
          <slot name="footer" />
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
.gs-side-sheet__scrim {
  position: fixed;
  inset: 0;
  z-index: 1100;
  background: rgb(26 37 46 / 28%);
}

.gs-side-sheet {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 1101;
  display: flex;
  flex-direction: column;
  width: min(var(--gs-side-sheet-width), 100vw);
  background: #fff;
  box-shadow: -8px 0 32px rgb(26 37 46 / 20%);
  color: var(--ui-black);
  font-family: 'Cabin', sans-serif;

  &:focus {
    outline: none;
  }

  @media (max-width: 599px) {
    width: 100vw;
  }
}

.gs-side-sheet__header {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 24px 0;
}

.gs-side-sheet__heading {
  min-width: 0;
}

.gs-side-sheet__title {
  margin: 0;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
}

.gs-side-sheet__close {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin-left: auto;
  border: 0;
  border-radius: 50%;
  background: #f4f2ed;
  color: var(--ui-black);
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ui-green);
    outline-offset: 2px;
  }
}

.gs-side-sheet__body {
  flex: 1 1 auto;
  padding: 12px 24px 24px;
  overflow-y: auto;
}

.gs-side-sheet__footer {
  flex: 0 0 auto;
  padding: 16px 24px;
  border-top: 1px solid #eee;
  background: #fff;
}

.gs-side-sheet-enter-active,
.gs-side-sheet-leave-active {
  transition: transform 240ms cubic-bezier(0.2, 0, 0, 1);
}

.gs-side-sheet-enter-from,
.gs-side-sheet-leave-to {
  transform: translateX(100%);
}

.gs-side-sheet-scrim-enter-active,
.gs-side-sheet-scrim-leave-active {
  transition: opacity 200ms ease;
}

.gs-side-sheet-scrim-enter-from,
.gs-side-sheet-scrim-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .gs-side-sheet-enter-active,
  .gs-side-sheet-leave-active,
  .gs-side-sheet-scrim-enter-active,
  .gs-side-sheet-scrim-leave-active {
    transition: none;
  }
}
</style>
