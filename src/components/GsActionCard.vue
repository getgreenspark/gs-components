<script lang="ts" setup>
import { computed } from 'vue'

interface Props {
  padding: string
  width?: string
  height?: string
  disabled?: boolean
  fullWidth?: boolean
  ariaLabel?: string
  selected?: boolean
  /** `outlined`: a 2px grey border, 8px corners, green text on hover. `tile`: an off-white tile with the app's 8px corners that keeps its text colour on hover. */
  variant?: 'outlined' | 'tile'
  /** `danger` draws the border red, e.g. for something that needs the user's attention. */
  tone?: 'default' | 'danger'
}

const props = withDefaults(defineProps<Props>(), {
  width: 'auto',
  height: 'auto',
  disabled: false,
  fullWidth: false,
  selected: false,
  variant: 'outlined',
  tone: 'default',
})

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const classes = computed(() => [
  'gs-action-card',
  `gs-action-card--${props.variant}`,
  {
    'gs-action-card--danger': props.tone === 'danger',
    'gs-action-card--disabled': props.disabled,
    'gs-action-card--full-width': props.fullWidth,
    'gs-action-card--selected': props.selected,
  },
])

const handleClick = (event: MouseEvent) => {
  if (!props.disabled) {
    emit('click', event)
  }
}

// A `div`, not a `<button>`, because a card holds any content. So it takes a button's keys itself: Enter
// clicks on keydown, Space on keyup (and does not scroll the page), and only when Space went down on the
// card too, as a press that started elsewhere and ends here is not a click. A key click is dispatched
// as a native click, so `click` always carries a `MouseEvent`, as from a `<button>`.
let spaceDown = false

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter') {
    event.preventDefault()
    ;(event.currentTarget as HTMLElement).click()
  } else if (event.key === ' ') {
    event.preventDefault()
    spaceDown = true
  }
}

const handleKeyup = (event: KeyboardEvent) => {
  if (event.key !== ' ' || !spaceDown) return
  spaceDown = false
  ;(event.currentTarget as HTMLElement).click()
}

const handleBlur = () => (spaceDown = false)
</script>

<template>
  <div
    :aria-disabled="disabled"
    :aria-label="ariaLabel"
    :class="classes"
    :style="{
      padding,
      width,
      height,
    }"
    :tabindex="disabled ? -1 : 0"
    role="button"
    @click="handleClick"
    @keydown.self="handleKeydown"
    @keyup.self="handleKeyup"
    @blur="handleBlur"
  >
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.gs-action-card {
  font-family: 'Cabin', sans-serif;
  border-radius: 8px;
  border: 2px solid var(--gray-light-CC);
  transition: all 0.2s ease-in-out;

  &:hover:not(.gs-action-card--disabled) {
    border-color: var(--ui-green);
    cursor: pointer;
    color: var(--ui-green);
  }

  &:focus-visible {
    outline: 2px solid var(--ui-green);
    outline-offset: 2px;
  }

  &--disabled {
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
  }

  &--full-width {
    width: 100%;
  }

  &--selected {
    border-color: var(--ui-green);
    color: var(--ui-green);
  }
}

.gs-action-card--tile {
  overflow: hidden;
  border-color: var(--gray-light-E4);
  background: var(--ui-white);
  color: var(--ui-black);
  transition:
    border-color 0.2s ease-in-out,
    box-shadow 0.2s ease-in-out;

  // A tile keeps its text colour; only the border turns green.
  &:hover:not(.gs-action-card--disabled),
  &.gs-action-card--selected {
    color: var(--ui-black);
  }

  &.gs-action-card--selected {
    border-color: var(--ui-green);
    box-shadow: 0 4px 14px color-mix(in srgb, var(--ui-green) 15%, transparent);
  }

  &.gs-action-card--disabled {
    opacity: 1;
    border-color: var(--gray-light-F5);
    background: var(--gray-light-F5);
  }
}

// A disabled card keeps its disabled look, and a selected one its selected border.
.gs-action-card--danger:not(:hover):not(.gs-action-card--disabled):not(.gs-action-card--selected) {
  border-color: color-mix(in srgb, var(--ui-red) 50%, transparent);
}
</style>
