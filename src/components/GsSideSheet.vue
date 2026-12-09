<script lang="ts">
import { shallowReactive } from 'vue'

// Lib mode leaves this expression to the consumer's bundler, which replaces it (as Vue's own dev checks are).
declare const process: { env: { NODE_ENV?: string } }
// A script-tag load of the UMD bundle has no bundler and no `process`: then there are no dev checks.
let isDev = false
try {
  isDev = process.env.NODE_ENV !== 'production'
} catch {
  isDev = false
}

// Sheets can stack, and close in any order, so one lock is shared by all of them: the first sheet
// saves the page's inline styles and scroll position, and the last one to close restores them.
let lockCount = 0
let restorePage: (() => void) | undefined
// The open sheets, the last one on top. Only that one keeps keyboard focus inside itself.
const openSheets = shallowReactive<object[]>([])
// The dev warning about a dialog under the sheet is shown once.
let warnedAboutDialog = false

// Locks the page the way Vuetify's blocking overlays do: the root element is pinned in place, so a
// scrollbar that Vuetify forces on it stays and the page does not shift.
function lockPage() {
  if (lockCount++ === 0) {
    const root = document.documentElement
    const { style } = root
    const previous = {
      position: style.position,
      top: style.top,
      left: style.left,
      width: style.width,
      overflowY: style.overflowY,
    }
    // Under a Vuetify blocking overlay the root is already fixed and `window.scrollY` reads 0;
    // the position it saved is in these custom properties, as negative pixels.
    const blocked = root.classList.contains('v-overlay-scroll-blocked')
    const saved = (name: string) => -parseFloat(style.getPropertyValue(name)) || 0
    const scrollX = blocked ? saved('--v-body-scroll-x') : window.scrollX
    const scrollY = blocked ? saved('--v-body-scroll-y') : window.scrollY
    const hadScrollbar = window.innerWidth > root.clientWidth

    style.position = 'fixed'
    style.top = `${-scrollY}px`
    style.left = `${-scrollX}px`
    style.width = '100%'
    // Without it the scrollbar would vanish with the scrolling, and the page would widen.
    if (hadScrollbar) style.overflowY = 'scroll'

    restorePage = () => {
      Object.assign(style, previous)
      // A Vuetify overlay opened from the sheet is still blocking the page. Hand it the position, so
      // its own restore lands there; scrolling now would do nothing while its class pins the root.
      if (root.classList.contains('v-overlay-scroll-blocked')) {
        style.setProperty('--v-body-scroll-x', `${-scrollX}px`)
        style.setProperty('--v-body-scroll-y', `${-scrollY}px`)
        return
      }
      const { scrollBehavior } = style
      style.scrollBehavior = 'auto'
      window.scrollTo(scrollX, scrollY)
      style.scrollBehavior = scrollBehavior
    }
  }

  let locked = true
  return () => {
    if (!locked) return
    locked = false
    if (--lockCount === 0) {
      restorePage?.()
      restorePage = undefined
    }
  }
}
</script>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'
import { VIcon } from 'vuetify/components'
import { useTranslate } from '@tolgee/vue'

defineOptions({ name: 'GsSideSheet', inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    /**
     * Whether the sheet is open (`v-model`). Do not open it from inside a Vuetify dialog: the dialog
     * stacks above the sheet and keeps focus. A popup (menu, select) or dialog opened from the sheet
     * is fine.
     */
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
  'a[href], button, input:not([type="hidden"]), select, textarea, summary, iframe, audio[controls], video[controls], [contenteditable="true"], [tabindex]'
// The sheets stack by open order from this z-index, two layers each (scrim, panel). Vuetify overlays
// start at 2000, so a menu or dialog opened from a sheet stays above every sheet.
const BASE_Z_INDEX = 1100
// Dialogs and menus handle Escape and Tab themselves while they are open. A tooltip or snackbar does not.
const OVERLAY = '.v-dialog.v-overlay--active, .v-menu.v-overlay--active'
// An open select or menu closes on Escape; the Escape that closes it must not also close the sheet.
const OPEN_POPUP = '[aria-haspopup][aria-expanded="true"]'

const { t } = useTranslate()
const titleId = useId()
const panel = ref<HTMLElement | null>(null)

const cssWidth = computed(() =>
  typeof props.width === 'number' ? `${props.width}px` : props.width,
)

const self = {}
let opener: HTMLElement | null = null
// The dialogs and menus that were already open when the sheet opened; any other is above the sheet.
let overlaysBefore = new Set<Element>()
// Where this sheet sits among the open ones; kept while it leaves, so it does not drop under the others.
const level = ref(0)
watch(
  () => openSheets.indexOf(self),
  (index) => {
    if (index >= 0) level.value = index
  },
  { flush: 'sync' },
)
let unlockScroll: (() => void) | undefined
let escapeHitsPopup = false

// The element to give focus back to. A menu item goes away with its menu, so that is the menu's activator.
function findOpener() {
  const active = document.activeElement
  if (!(active instanceof HTMLElement)) return null
  const menuId = active.closest('.v-overlay')?.id
  const activator = menuId
    ? Array.from(document.querySelectorAll<HTMLElement>('[aria-controls]')).find(
        (el) => el.getAttribute('aria-controls') === menuId,
      )
    : undefined
  return activator ?? active
}

const overlayAbove = () =>
  Array.from(document.querySelectorAll(OVERLAY)).some(
    (overlay) => !overlaysBefore.has(overlay) && !panel.value?.contains(overlay),
  )

function close() {
  emit('update:modelValue', false)
  emit('close')
}

function release() {
  unlockScroll?.()
  unlockScroll = undefined
  const index = openSheets.indexOf(self)
  if (index >= 0) openSheets.splice(index, 1)
  document.removeEventListener('focusin', onFocusIn)
  document.removeEventListener('keydown', onDocumentKeydown)
  // Another sheet may be open on top, or focus may be in a popup: only take focus back from this sheet.
  const active = document.activeElement
  const focusIsHere = !active || active === document.body || !!panel.value?.contains(active)
  if (opener?.isConnected && focusIsHere) opener.focus()
  opener = null
}

const isTopmost = () => openSheets[openSheets.length - 1] === self

// Focus that lands outside the sheet, e.g. when the focused control was removed, returns to the panel.
// An active Vuetify overlay (a menu or dialog opened from the sheet) keeps its own focus.
function onFocusIn(event: FocusEvent) {
  const { target } = event
  if (!isTopmost() || !panel.value || !(target instanceof Element)) return
  if (panel.value.contains(target) || target.closest('.v-overlay--active')) return
  panel.value.focus()
}

// A removed focused control leaves focus on the body without a focusin; the keys then miss the panel.
function onDocumentKeydown(event: KeyboardEvent) {
  if (!isTopmost() || document.activeElement !== document.body) return
  onKeydownCapture(event)
  onKeydown(event)
}

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      if (
        isDev &&
        !warnedAboutDialog &&
        document.querySelector('.v-overlay--active.v-dialog, .v-overlay--active .v-dialog')
      ) {
        warnedAboutDialog = true
        console.warn('GsSideSheet opened from a Vuetify dialog: it renders under the dialog.')
      }
      opener = findOpener()
      overlaysBefore = new Set(document.querySelectorAll(OVERLAY))
      unlockScroll = lockPage()
      openSheets.push(self)
      document.addEventListener('focusin', onFocusIn)
      document.addEventListener('keydown', onDocumentKeydown)
      await nextTick()
      panel.value?.focus()
    } else {
      release()
    }
  },
  { immediate: true },
)

onBeforeUnmount(release)

// A radio group is one tab stop: its checked radio, or with none checked, its first one.
function isSkippedRadio(el: HTMLElement, root: HTMLElement) {
  if (!(el instanceof HTMLInputElement) || el.type !== 'radio' || el.checked || !el.name)
    return false
  const group = Array.from(root.querySelectorAll<HTMLInputElement>('input[type="radio"]')).filter(
    (radio) => radio.name === el.name && !radio.disabled,
  )
  return group.some((radio) => radio.checked) || group[0] !== el
}

function isTabbable(el: HTMLElement, root: HTMLElement) {
  return (
    el.tabIndex >= 0 &&
    !el.matches(':disabled') &&
    !isSkippedRadio(el, root) &&
    !el.closest('[inert]') &&
    // A control hidden with `visibility` keeps its box but cannot take focus.
    !['hidden', 'collapse'].includes(getComputedStyle(el).visibility) &&
    el.getClientRects().length > 0
  )
}

// Runs before the control that has focus sees the key, while an open popup is still marked open.
function onKeydownCapture(event: KeyboardEvent) {
  if (event.key === 'Escape' && !overlayAbove()) {
    // Focus can stay on the panel while a menu is open, e.g. when a click does not focus its activator.
    escapeHitsPopup =
      (event.target instanceof Element && !!event.target.closest(OPEN_POPUP)) ||
      !!panel.value?.querySelector(OPEN_POPUP)
  }
}

function onKeydown(event: KeyboardEvent) {
  // A dialog or menu opened after the sheet owns Escape and Tab, e.g. while it is still entering.
  if (overlayAbove()) return
  if (event.key === 'Escape') {
    const composing = event.isComposing || event.keyCode === 229
    if (!event.defaultPrevented && !composing && !escapeHitsPopup) close()
    return
  }
  if (event.key !== 'Tab' || !panel.value) return

  // Focus wraps inside the sheet; the panel itself counts as the position before the first control.
  const root = panel.value
  const tabbable = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) =>
    isTabbable(el, root),
  )
  const first = tabbable[0]
  const last = tabbable[tabbable.length - 1]
  const active = document.activeElement
  if (!first || !last) {
    event.preventDefault()
    root.focus()
    return
  }
  // Decided by position, so a control that cannot be tabbed to, such as a tabindex="-1" one, still wraps.
  // On the body (a removed control had focus) the browser would leave for the page behind the sheet.
  const lost = !active || !root.contains(active)
  // A radio group is one stop: its other radios count as that stop.
  const inStop = (stop: HTMLElement) =>
    active === stop ||
    (active instanceof HTMLInputElement &&
      stop instanceof HTMLInputElement &&
      active.type === 'radio' &&
      stop.type === 'radio' &&
      active.name === stop.name)
  const afterLast =
    !!active &&
    (inStop(last) || !!(last.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING))
  const beforeFirst =
    !!active &&
    (inStop(first) || !!(first.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_PRECEDING))
  if (event.shiftKey && (lost || beforeFirst)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && (lost || afterLast)) {
    event.preventDefault()
    first.focus()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="gs-side-sheet-scrim">
      <div
        v-if="modelValue"
        class="gs-side-sheet__scrim"
        :style="{ zIndex: BASE_Z_INDEX + level * 2 }"
        aria-hidden="true"
        @click="close"
      />
    </Transition>
    <Transition name="gs-side-sheet">
      <aside
        v-if="modelValue"
        ref="panel"
        v-bind="$attrs"
        class="gs-side-sheet"
        :style="{ '--gs-side-sheet-width': cssWidth, zIndex: BASE_Z_INDEX + level * 2 + 1 }"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="title && !ariaLabel && !$slots.header ? titleId : undefined"
        :aria-label="ariaLabel ?? ($slots.header ? title : undefined)"
        tabindex="-1"
        @keydown.capture="onKeydownCapture"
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
  background: rgb(26 37 46 / 28%);
}

.gs-side-sheet {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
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
