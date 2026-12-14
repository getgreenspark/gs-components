<script lang="ts">
// Safari and Firefox on macOS do not focus a button on a mouse click, so the opener of a sheet may not
// have focus. The control last pressed is kept for it, but only for a moment after its release: a press
// long before a sheet opened from code is not what opened it.
const PRESS_MS = 1000
let pressed: HTMLElement | null = null
let pressedAt = 0
if (typeof document !== 'undefined') {
  document.addEventListener(
    'pointerdown',
    (event) => {
      const target = event.target instanceof Element ? event.target : null
      pressed = target?.closest<HTMLElement>('button, a[href], [tabindex], [role="button"]') ?? null
      pressedAt = Date.now()
    },
    true,
  )
  document.addEventListener('pointerup', () => (pressedAt = Date.now()), true)
}
</script>

<script setup lang="ts">
import { mergeProps, nextTick, onBeforeUnmount, ref, useAttrs, useId, watch } from 'vue'
import { VDialog, VIcon } from 'vuetify/components'
import { useTranslate } from '@tolgee/vue'
import { SlotNodes, slotHasContent } from '@/helpers/slotHasContent'

// Extra attributes: `role` and `aria-*` go to the dialog root, which is the element with the dialog role.
// Everything else lands on the visible panel: `class` and `content-class` are merged with the sheet's
// own class, and `data-testid`, `id`, `style` and listeners go on the panel.
defineOptions({ name: 'GsSideSheet', inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    /** Whether the sheet is open (`v-model`). */
    modelValue: boolean
    /** A number, or a string without a unit, is read as pixels. Under 600px wide the sheet always fills the screen. */
    width?: number | string
    title?: string
    /** The dialog's name when there is no `title`, or when the `header` slot replaces it. */
    ariaLabel?: string
    /** Accessible name of the close button. */
    closeLabel?: string
    /**
     * Keeps the body mounted (hidden) once the sheet has opened, so work a control in it started, such as a
     * pop-up whose callbacks the control handles, outlives the sheet closing.
     */
    keepContent?: boolean
  }>(),
  {
    width: 760,
    title: undefined,
    ariaLabel: undefined,
    closeLabel: undefined,
    keepContent: false,
  },
)

// Set on the first open: Vuetify's `eager` would mount the content before the sheet is ever opened.
const hasOpened = ref(false)
// A kept sheet stays in the page once closed: hide its root too, so the closed sheet is not a
// dialog in the accessibility tree and does not cover the page.
const isKeptClosed = ref(false)

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  /** The slide-out has ended, and the panel is gone. */
  (e: 'afterLeave'): void
}>()

defineSlots<{
  /** Replaces the title; the close button stays at the end of the row. */
  header?(props: { close: () => void }): unknown
  /** The body, the only part of the sheet that scrolls. */
  default?(): unknown
  /**
   * Pinned to the bottom of the sheet, e.g. a row of buttons, laid out in a row aligned to the end (give a single wrapper
   * `flex: 1` to fill the width). The footer is left out when the slot
   * renders nothing, but a component always counts as content: put `v-if` on `<template #footer>`.
   */
  footer?(): unknown
}>()

const { t } = useTranslate()
const titleId = useId()
const attrs = useAttrs()
const dialog = ref<{ contentEl?: HTMLElement } | null>(null)

const panelClass = () => ['gs-side-sheet', attrs.class, attrs.contentClass, attrs['content-class']]
const isRootAttr = (key: string) => key === 'role' || key.startsWith('aria-')
const rootAttrs = () => Object.fromEntries(Object.entries(attrs).filter(([key]) => isRootAttr(key)))
const panelProps = () => {
  const own = ['class', 'contentClass', 'content-class']
  const rest = Object.entries(attrs).filter(([key]) => !own.includes(key) && !isRootAttr(key))
  return mergeProps(Object.fromEntries(rest), { onKeydown: onPanelKeydown })
}

// The sheet is a right-anchored `v-dialog`: Vuetify traps focus, closes it on Escape or a click on the
// scrim, blocks the page scroll, and stacks the menus and dialogs opened from it above it.
let opener: HTMLElement | null = null

// Every close goes through here, so that a click on the scrim or the close button during the leave
// transition, after the parent has already closed the sheet, does not report a second close.
function close() {
  if (!props.modelValue) return
  emit('update:modelValue', false)
}

function onUpdate(open: boolean) {
  if (!open) close()
}

// Vuetify's Escape handler sits on the window and ignores these: an IME cancelling its candidate, and
// a control inside the sheet that already used the key (e.g. cancelling a rename).
function onPanelKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  if (event.isComposing || event.keyCode === 229 || event.defaultPrevented) event.stopPropagation()
}

// A menu item goes away with its menu, so the opener is then the menu's activator, which points at the
// menu with `aria-controls` (Vuetify gives the menu overlay that id). Only a Vuetify menu does this.
// With no focus, as after a mouse click in Safari, the opener is the control that was pressed. So it is
// when Safari focused a container of that control instead, such as a dialog's content (tabindex -1).
function findOpener() {
  const focused = document.activeElement
  const recentPress = Date.now() - pressedAt < PRESS_MS ? pressed : null
  const focusedHoldsPress =
    !!recentPress && !!focused && focused !== recentPress && focused.contains(recentPress)
  const source = !focused || focused === document.body || focusedHoldsPress ? recentPress : focused
  pressed = null
  if (!(source instanceof HTMLElement) || !source.isConnected) return null
  const overlay = source.closest('.v-overlay')
  const menuId = overlay?.classList.contains('v-menu') ? overlay.id : ''
  const activator = menuId
    ? Array.from(document.querySelectorAll<HTMLElement>('[aria-controls]')).find(
        (el) => el.getAttribute('aria-controls') === menuId,
      )
    : undefined
  return activator ?? source
}

// A control inside a dialog that closed as the sheet opened may stay in the page, hidden (an `eager`
// dialog), where `focus()` does nothing. Vuetify links a dialog to its activator only in its own state.
function isVisible(el: HTMLElement) {
  if (typeof el.checkVisibility === 'function' && !el.checkVisibility()) return false
  // No layout in jsdom, where the check above says yes: look for a hidden ancestor.
  for (let node: Element | null = el; node; node = node.parentElement) {
    if (getComputedStyle(node).display === 'none') return false
  }
  return true
}

// Vuetify gives focus back only to the activator slot, which a sheet opened with `v-model` has not got.
// Focus a consumer moved elsewhere on the page stays there: it is restored only from nowhere (body), from
// inside the sheet, or from a dialog or menu that has closed (e.g. the confirm dialog that closed it).
function restoreFocus() {
  const active = document.activeElement
  const inClosedOverlay = !!active?.closest('.v-overlay') && !active.closest('.v-overlay--active')
  const mine =
    !active ||
    active === document.body ||
    !!dialog.value?.contentEl?.contains(active) ||
    inClosedOverlay
  if (opener?.isConnected && opener !== document.body && isVisible(opener) && mine) opener.focus()
  opener = null
}

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      hasOpened.value = true
      isKeptClosed.value = false
      opener = findOpener()
      return
    }
    await nextTick()
    restoreFocus()
  },
  { immediate: true },
)

// Not at once: while the dialog is still open, its focus retention would pull focus back in.
onBeforeUnmount(() => nextTick(restoreFocus))

const onAfterLeave = () => {
  isKeptClosed.value = props.keepContent && !props.modelValue
  emit('afterLeave')
}
</script>

<template>
  <v-dialog
    ref="dialog"
    :class="['gs-side-sheet-root', { 'gs-side-sheet-root--kept-closed': isKeptClosed }]"
    :content-class="panelClass()"
    :content-props="panelProps()"
    scrim="#1a252e"
    transition="gs-side-sheet"
    :model-value="modelValue"
    :width="width"
    :eager="keepContent && hasOpened"
    :aria-labelledby="title && !ariaLabel && !$slots.header ? titleId : undefined"
    :aria-label="ariaLabel ?? ($slots.header ? title : undefined)"
    v-bind="rootAttrs()"
    @update:model-value="onUpdate"
    @after-leave="onAfterLeave"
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
    <template v-for="(footer, index) in [$slots.footer?.()]" :key="index">
      <div v-if="slotHasContent(footer)" class="gs-side-sheet__footer">
        <SlotNodes :nodes="footer" />
      </div>
    </template>
  </v-dialog>
</template>

<!-- Not scoped: the panel is rendered by Vuetify, in its overlay container. -->
<style lang="scss">
// The Crisp chat launcher sits above every overlay (its own z-index is far above Vuetify's), so it
// would cover the sheet's pinned footer. Hide it while a sheet is open; Crisp keeps its state.
body:has(.gs-side-sheet-root.v-overlay--active) .crisp-client {
  display: none !important;
}

.gs-side-sheet-root {
  --v-overlay-opacity: 0.28;
}

.gs-side-sheet-root--kept-closed {
  display: none !important;
}

.v-dialog > .v-overlay__content.gs-side-sheet {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: auto;
  // A full-height column: the header and footer stay put and only the body scrolls.
  display: flex;
  flex-direction: column;
  height: 100%;
  max-width: 100vw;
  max-height: none;
  margin: 0;
  overflow: hidden;
  background: #fff;
  box-shadow: -8px 0 32px rgb(26 37 46 / 20%);
  color: var(--ui-black);
  font-family: 'Cabin', sans-serif;

  // The width is an inline style from Vuetify.
  @media (max-width: 599px) {
    width: 100vw !important;
  }
}

.gs-side-sheet__header {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 24px;
  // The same line as the footer's, so the pinned header reads apart from the scrolling body.
  border-bottom: 1px solid #e4e4e4;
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
  min-height: 0;
  padding: 20px 24px 24px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.gs-side-sheet__footer {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
  padding: 14px 24px 18px;
  border-top: 1px solid #e4e4e4;
  background: #fff;
  box-shadow: 0 -6px 20px rgb(26 37 46 / 6%);
}

.gs-side-sheet-enter-active,
.gs-side-sheet-leave-active {
  transition: transform 240ms cubic-bezier(0.2, 0, 0, 1);
}

.gs-side-sheet-enter-from,
.gs-side-sheet-leave-to {
  transform: translateX(100%);
}

@media (prefers-reduced-motion: reduce) {
  .gs-side-sheet-enter-active,
  .gs-side-sheet-leave-active {
    transition: none;
  }
}
</style>
