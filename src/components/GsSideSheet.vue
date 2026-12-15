<script lang="ts">
// Safari and Firefox on macOS do not focus a button on a mouse click, so the opener of a sheet may not
// have focus. The control last pressed is kept for it, but only for a moment after its release: a press
// long before a sheet opened from code is not what opened it. The page's presses are watched only while
// a sheet is in the page: the first one mounted adds the listeners, the last one unmounted removes them.
const PRESS_MS = 1000
let pressed: HTMLElement | null = null
let pressedAt = 0

// The sheets in the page, each with the controls to give focus back to, best first.
interface Sheet {
  contentEl: () => HTMLElement | undefined
  openers: HTMLElement[]
}
const sheets = new Set<Sheet>()

const controlAt = (target: unknown) =>
  target instanceof Element
    ? target.closest<HTMLElement>('button, a[href], [tabindex], [role="button"]')
    : null

function onPointerdown(event: PointerEvent) {
  pressed = controlAt(event.target)
  pressedAt = Date.now()
}

function onPointerup() {
  pressedAt = Date.now()
}

function watchPresses(sheet: Sheet) {
  sheets.add(sheet)
  if (sheets.size > 1) return
  document.addEventListener('pointerdown', onPointerdown, true)
  document.addEventListener('pointerup', onPointerup, true)
}

function unwatchPresses(sheet: Sheet) {
  sheets.delete(sheet)
  if (sheets.size > 0) return
  document.removeEventListener('pointerdown', onPointerdown, true)
  document.removeEventListener('pointerup', onPointerup, true)
  pressed = null
}
</script>

<script setup lang="ts">
import { mergeProps, nextTick, onBeforeUnmount, onMounted, ref, useAttrs, useId, watch } from 'vue'
import { VDialog, VIcon } from 'vuetify/components'
import { useLibraryTranslate } from '@/helpers/translate'
import { SlotBox } from '@/helpers/slotHasContent'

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
  }>(),
  {
    width: 760,
    title: undefined,
    ariaLabel: undefined,
    closeLabel: undefined,
  },
)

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

const { t } = useLibraryTranslate()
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
const sheet: Sheet = { contentEl: () => dialog.value?.contentEl, openers: [] }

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
// Vuetify has no API that gives the activator of an element inside a menu, so this reads the menu's
// `v-overlay` and `v-menu` classes; the specs for a sheet opened from a menu item cover it.
// With no focus, as after a mouse click in Safari, the opener is the control that was pressed. So it is
// when Safari focused a container of that control instead, such as a dialog's content (tabindex -1).
// A sheet mounted already open (`v-if`) was not there to see the press, so it takes the click being handled.
// An opener inside another sheet goes away when that sheet closes, so that sheet's own openers follow it.
function findOpeners(): HTMLElement[] {
  const focused = document.activeElement
  const recentPress =
    (Date.now() - pressedAt < PRESS_MS ? pressed : null) ??
    (window.event?.type === 'click' ? controlAt(window.event.target) : null)
  const focusedHoldsPress =
    !!recentPress && !!focused && focused !== recentPress && focused.contains(recentPress)
  const source = !focused || focused === document.body || focusedHoldsPress ? recentPress : focused
  pressed = null
  if (!(source instanceof HTMLElement) || !source.isConnected) return []
  const overlay = source.closest('.v-overlay')
  const menuId = overlay?.classList.contains('v-menu') ? overlay.id : ''
  const activator = menuId
    ? Array.from(document.querySelectorAll<HTMLElement>('[aria-controls]')).find(
        (el) => el.getAttribute('aria-controls') === menuId,
      )
    : undefined
  const opener = activator ?? source
  const around = Array.from(sheets).find((other) => other.contentEl()?.contains(opener))
  return [opener, ...(around?.openers ?? [])]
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

// Vuetify has no API that says whether an element is in a closed overlay, so this reads the
// `v-overlay--active` class; the specs for a sheet closed from a confirm dialog cover it.
const inClosedOverlay = (el: Element) =>
  !!el.closest('.v-overlay') && !el.closest('.v-overlay--active')

// Vuetify gives focus back only to the activator slot, which a sheet opened with `v-model` has not got.
// Focus a consumer moved elsewhere on the page stays there: it is restored only from nowhere (body), from
// inside the sheet, or from a dialog or menu that has closed (e.g. the confirm dialog that closed it).
function restoreFocus() {
  const active = document.activeElement
  const mine =
    !active ||
    active === document.body ||
    !!dialog.value?.contentEl?.contains(active) ||
    inClosedOverlay(active)
  const opener = sheet.openers.find(
    (el) => el.isConnected && el !== document.body && isVisible(el) && !inClosedOverlay(el),
  )
  if (mine) opener?.focus()
  sheet.openers = []
}

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      sheet.openers = findOpeners()
      return
    }
    await nextTick()
    restoreFocus()
  },
  { immediate: true },
)

onMounted(() => watchPresses(sheet))
onBeforeUnmount(() => {
  unwatchPresses(sheet)
  // Not at once: while the dialog is still open, its focus retention would pull focus back in.
  void nextTick(restoreFocus)
})
</script>

<template>
  <v-dialog
    ref="dialog"
    class="gs-side-sheet-root"
    :content-class="panelClass()"
    :content-props="panelProps()"
    scrim="var(--ui-scrim)"
    :opacity="0.28"
    transition="gs-side-sheet"
    :model-value="modelValue"
    :width="width"
    :aria-labelledby="title && !ariaLabel && !$slots.header ? titleId : undefined"
    :aria-label="ariaLabel ?? ($slots.header ? title : undefined)"
    v-bind="rootAttrs()"
    @update:model-value="onUpdate"
    @after-leave="emit('afterLeave')"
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
    <SlotBox :nodes="$slots.footer?.()" class="gs-side-sheet__footer" />
  </v-dialog>
</template>

<!-- Not scoped: the panel is rendered by Vuetify, in its overlay container. -->
<style lang="scss">
// The element selector outweighs Vuetify's own rules for a dialog's content.
.gs-side-sheet-root > div.gs-side-sheet {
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
  background: var(--gray-light-FF);
  box-shadow: -8px 0 32px color-mix(in srgb, var(--ui-scrim) 20%, transparent);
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
  border-bottom: 1px solid var(--gray-light-E4);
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
  background: var(--ui-beige-light);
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
  border-top: 1px solid var(--gray-light-E4);
  background: var(--gray-light-FF);
  box-shadow: 0 -6px 20px color-mix(in srgb, var(--ui-scrim) 6%, transparent);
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
