<script setup lang="ts">
import { computed, mergeProps, nextTick, onBeforeUnmount, ref, useAttrs } from 'vue'
import { VIcon, VMenu } from 'vuetify/components'
import type { GsOverflowMenuItem } from '@/helpers/interfaces'
import { useLibraryTranslate } from '@/helpers/translate'
import { COPY_RESULT_MS, useCopy } from '@/helpers/useCopy'

defineOptions({ name: 'GsOverflowMenu', inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    items: GsOverflowMenuItem[]
    /** The accessible name of the button and of the menu, e.g. "More actions for Fern & Field". */
    label: string
    /** `plain`: a borderless 36px button, for rows. `outlined`: a bordered 48px button beside other buttons. */
    variant?: 'plain' | 'outlined'
  }>(),
  { variant: 'plain' },
)

const emit = defineEmits<{
  (e: 'select', key: string): void
  (e: 'copied', key: string): void
  (e: 'copy-error', key: string, reason: unknown): void
}>()

const { t } = useLibraryTranslate()
const { results, copy } = useCopy()
const attrs = useAttrs()

const isOpen = ref(false)
// Vuetify puts its own ref on the button in the activator slot, so the button is read from the menu.
const menu = ref<{ activatorEl?: HTMLElement } | null>(null)
// Without scrolling: the button may be out of view when the menu closes.
const focusButton = (): void => menu.value?.activatorEl?.focus({ preventScroll: true })
const panel = ref<HTMLElement | null>(null)
// The last copy result, for screen readers.
const status = ref('')
// One timer for the announcement, so an earlier copy's reset does not clear a newer result.
let statusTimer: ReturnType<typeof setTimeout> | undefined
let unmounted = false

// A line goes above each run of destructive items that follows other items.
const rows = computed(() =>
  props.items.map((item, index) => ({
    item,
    divider: !!item.danger && index > 0 && !props.items[index - 1]?.danger,
  })),
)

const menuItems = (): HTMLElement[] =>
  Array.from(panel.value?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])

/** Focus is in the closing menu, or nowhere: on the body or on an item that is gone. */
function focusIsLost(): boolean {
  const focused = document.activeElement
  return (
    !focused ||
    focused === document.body ||
    !focused.isConnected ||
    !!panel.value?.contains(focused)
  )
}

// Vuetify closes the menu on an Escape anywhere in the window, also when focus has dropped to the page,
// so the window is watched for that key while the menu is open.
let escapePressed = false
function onWindowKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') escapePressed = true
}
const watchEscape = (): void => window.addEventListener('keydown', onWindowKeydown, true)
const unwatchEscape = (): void => window.removeEventListener('keydown', onWindowKeydown, true)

function onToggle(open: boolean): void {
  isOpen.value = open
  if (open) {
    watchEscape()
    // Focus moves into the menu as it opens, as for any menu button. Not at nextTick: Vuetify marks the
    // menu as the top overlay in a timeout, and until then a dialog or side sheet the menu sits in still
    // traps focus and pulls it back. Vuetify has no event for when the menu becomes the top overlay, so
    // this waits two timeouts, as Vuetify's own menu does before it focuses an item; a spec covers it.
    setTimeout(() =>
      setTimeout(() => {
        if (isOpen.value && !unmounted) menuItems()[0]?.focus()
      }),
    )
    return
  }
  unwatchEscape()
  // Closed from inside (Escape, Tab, a click outside while an item had focus), or by Escape wherever focus
  // was: focus goes back to the button. A click outside that already took focus out of the menu leaves it there.
  const byEscape = escapePressed
  escapePressed = false
  const focused = document.activeElement
  if (byEscape ? focusIsLost() : focused && panel.value?.contains(focused)) focusButton()
}

// The arrow keys, Home and End move between the items, as in a Vuetify list. Enter and Space click the
// focused item natively.
function onKeydown(event: KeyboardEvent): void {
  const items = menuItems()
  if (!items.length) return
  const current = items.indexOf(document.activeElement as HTMLElement)
  let next: number
  switch (event.key) {
    case 'ArrowDown':
      next = (current + 1) % items.length
      break
    case 'ArrowUp':
      next = (current - 1 + items.length) % items.length
      break
    case 'Home':
      next = 0
      break
    case 'End':
      next = items.length - 1
      break
    default:
      return
  }
  event.preventDefault()
  items[next]?.focus()
}

function announce(text: string): void {
  status.value = text
  clearTimeout(statusTimer)
  statusTimer = setTimeout(() => (status.value = ''), COPY_RESULT_MS)
}

async function copyItem(item: GsOverflowMenuItem): Promise<void> {
  const outcome = await copy(item.key, item.copyText ?? '')
  if (!outcome) return
  if (outcome.result === 'copied') {
    announce(t.value('copied'))
    emit('copied', item.key)
  } else {
    announce(t.value('copy_failed'))
    emit('copy-error', item.key, outcome.reason)
  }
}

function onItemClick(event: MouseEvent, item: GsOverflowMenuItem): void {
  if (item.copyText !== undefined) {
    // A copy item confirms in place: the click does not reach the menu, which closes on a click inside it.
    event.stopPropagation()
    void copyItem(item)
    return
  }
  isOpen.value = false
  emit('select', item.key)
  // After the menu has closed, unless the selected action moved focus elsewhere (a dialog it opened).
  void nextTick(() => {
    if (focusIsLost()) focusButton()
  })
}

const itemLabel = (item: GsOverflowMenuItem): string => {
  const result = results.value[item.key]
  if (result === 'copied') return t.value('copied')
  if (result === 'failed') return t.value('copy_failed')
  return item.label
}

// The name stays the label while the text shows a copy result: the status region announces the result.
const itemName = (item: GsOverflowMenuItem): string =>
  item.description ? `${item.label} ${item.description}` : item.label

const itemIcon = (item: GsOverflowMenuItem): string | undefined => {
  const result = results.value[item.key]
  if (result === 'copied') return 'mdi-check'
  if (result === 'failed') return 'mdi-alert-circle-outline'
  return item.icon
}

onBeforeUnmount(() => {
  unmounted = true
  unwatchEscape()
  clearTimeout(statusTimer)
})
</script>

<template>
  <div class="gs-overflow-menu-root">
    <v-menu
      ref="menu"
      :model-value="isOpen"
      location="bottom end"
      :offset="6"
      @update:model-value="onToggle"
    >
      <template #activator="{ props: menuProps }">
        <button
          type="button"
          v-bind="mergeProps(menuProps, attrs)"
          :class="[
            'gs-overflow-menu__button',
            `gs-overflow-menu__button--${variant}`,
            { 'gs-overflow-menu__button--open': isOpen },
          ]"
          :aria-label="label"
        >
          <v-icon icon="mdi-dots-vertical" size="22" aria-hidden="true" />
        </button>
      </template>
      <div
        ref="panel"
        class="gs-overflow-menu"
        role="menu"
        :aria-label="label"
        @keydown="onKeydown"
      >
        <template v-for="{ item, divider } in rows" :key="item.key">
          <div v-if="divider" class="gs-overflow-menu__divider" role="separator" />
          <button
            type="button"
            role="menuitem"
            tabindex="-1"
            :data-key="item.key"
            :aria-label="itemName(item)"
            :class="[
              'gs-overflow-menu__item',
              {
                'gs-overflow-menu__item--danger': item.danger,
                [`gs-overflow-menu__item--${results[item.key]}`]: results[item.key],
              },
            ]"
            @click="onItemClick($event, item)"
          >
            <v-icon
              v-if="itemIcon(item)"
              :icon="itemIcon(item)"
              size="18"
              class="gs-overflow-menu__icon"
              aria-hidden="true"
            />
            <span class="gs-overflow-menu__text">
              <span class="gs-overflow-menu__label">{{ itemLabel(item) }}</span>
              <span v-if="item.description" class="gs-overflow-menu__description">
                {{ item.description }}
              </span>
            </span>
          </button>
        </template>
      </div>
    </v-menu>
    <!-- In the page only while the menu is open or a result is showing: a copy needs the menu open, so the
         region exists before its text changes, and a list of rows does not carry one per row. -->
    <span
      v-if="isOpen || status"
      class="gs-overflow-menu__status"
      role="status"
      aria-live="polite"
      >{{ status }}</span
    >
  </div>
</template>

<style lang="scss" scoped>
// One root element, so `v-show` and `<Transition>` on the component reach the button and its status.
.gs-overflow-menu-root {
  display: inline-flex;
  flex-shrink: 0;
}

.gs-overflow-menu__button {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  color: var(--grey-scale-100);
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;

  &:focus-visible {
    outline: 2px solid var(--ui-green);
    outline-offset: 2px;
  }

  &--plain {
    width: 36px;
    height: 36px;
    border: 0;
    background: transparent;

    &:hover,
    &.gs-overflow-menu__button--open {
      background: var(--gray-light-ED);
    }
  }

  &--outlined {
    width: 48px;
    height: 48px;
    border: 1px solid var(--gray-light-CC);
    background: var(--gray-light-FF);

    &:hover,
    &.gs-overflow-menu__button--open {
      border-color: var(--grey-scale-100);
    }
  }
}

.gs-overflow-menu {
  display: flex;
  flex-direction: column;
  min-width: 240px;
  // Vuetify limits the menu's height to the window, but scrolls only its own lists, cards and sheets.
  overflow-y: auto;
  padding: 6px;
  border-radius: 12px;
  background: var(--gray-light-FF);
  // The library's menu shadow, as on GsActionButton's menu.
  box-shadow: 0 4px 4px 0 rgb(0 0 0 / 15%);
  font-family: 'Cabin', sans-serif;
}

.gs-overflow-menu__item {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 14px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--ui-black);
  font: inherit;
  font-size: 15px;
  line-height: 20px;
  min-height: 40px;
  text-align: left;
  cursor: pointer;

  &:hover {
    background-color: var(--grey-scale-20);
  }

  &:focus-visible {
    background-color: var(--grey-scale-30);
    outline: none;
  }

  &--danger {
    color: var(--ui-red-dark);
  }

  &--copied {
    color: var(--ui-green);
  }

  &--failed {
    color: var(--ui-red-dark);
  }
}

.gs-overflow-menu__icon {
  flex-shrink: 0;
  color: inherit;
}

.gs-overflow-menu__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.gs-overflow-menu__description {
  font-size: 13px;
  line-height: 18px;
  color: var(--grey-scale-80);
  overflow-wrap: anywhere;
}

.gs-overflow-menu__divider {
  flex-shrink: 0;
  height: 1px;
  margin: 4px 8px;
  background: var(--gray-light-ED);
}

// Announces a copy result to screen readers; the item's name does not change.
.gs-overflow-menu__status {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}
</style>
