<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

export interface GsFilterCategory {
  title: string
  value: string
  disabled?: boolean
  activeColor?: string
}

const props = withDefaults(
  defineProps<{
    modelValue?: string
    categories: GsFilterCategory[]
    variant?: 'dark' | 'light'
    // Show only each option's icon slot; the title becomes the option's accessible name and tooltip.
    iconOnly?: boolean
  }>(),
  {
    variant: 'dark',
    iconOnly: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

defineSlots<{
  icon?(props: { category: GsFilterCategory; active: boolean }): unknown
}>()

function select(category: GsFilterCategory) {
  if (category.value === props.modelValue) return
  emit('update:modelValue', category.value)
}

// How much of the next option stays in view when the selected one is scrolled into view.
const PEEK = 48

const root = ref<HTMLElement | null>(null)
const canScrollStart = ref(false)
const canScrollEnd = ref(false)

// A fade marks each edge that hides more options, so a cut-off bar does not look complete.
function updateFades() {
  const el = root.value
  if (!el) return
  canScrollStart.value = el.scrollLeft > 1
  canScrollEnd.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 1
}

function revealActive(behavior: ScrollBehavior) {
  const el = root.value
  const active = el?.querySelector<HTMLElement>('.gs-filter__option--active')
  if (!el || !active) return
  const start = active.offsetLeft
  const end = start + active.offsetWidth
  if (start < el.scrollLeft) {
    el.scrollTo?.({ left: start - PEEK, behavior })
  } else if (end > el.scrollLeft + el.clientWidth) {
    el.scrollTo?.({ left: end + PEEK - el.clientWidth, behavior })
  }
}

let resizeObserver: ResizeObserver | undefined

onMounted(() => {
  revealActive('auto')
  updateFades()
  if (typeof ResizeObserver !== 'undefined' && root.value) {
    resizeObserver = new ResizeObserver(updateFades)
    resizeObserver.observe(root.value)
  }
})

onBeforeUnmount(() => resizeObserver?.disconnect())

// flush: 'post' measures the options after the DOM shows the new selection or list.
watch(
  () => props.modelValue,
  () => revealActive('smooth'),
  { flush: 'post' },
)

watch(() => props.categories, updateFades, { flush: 'post' })
</script>

<template>
  <div
    ref="root"
    :class="[
      'gs-filter',
      `gs-filter--${variant}`,
      { 'gs-filter--icon-only': iconOnly },
      { 'gs-filter--fade-start': canScrollStart, 'gs-filter--fade-end': canScrollEnd },
    ]"
    role="group"
    @scroll.passive="updateFades"
  >
    <button
      v-for="category in categories"
      :key="category.value"
      type="button"
      :class="['gs-filter__option', { 'gs-filter__option--active': category.value === modelValue }]"
      :style="category.activeColor ? { '--gs-filter-active-bg': category.activeColor } : undefined"
      :disabled="category.disabled"
      :aria-pressed="category.value === modelValue"
      :aria-label="iconOnly ? category.title : undefined"
      :title="iconOnly ? category.title : undefined"
      @click="select(category)"
    >
      <slot name="icon" :category="category" :active="category.value === modelValue" />
      <span v-if="!iconOnly" class="gs-filter__title">{{ category.title }}</span>
    </button>
  </div>
</template>

<style lang="scss" scoped>
.gs-filter {
  --gs-filter-track-bg: #e8e7e2;
  --gs-filter-color: var(--ui-dark-gray);
  --gs-filter-fade: 48px;
  --gs-filter-fade-start: 0px;
  --gs-filter-fade-end: 0px;

  // The offset parent of the options, so their offsetLeft is measured from the bar.
  position: relative;
  // A block, so its margins collapse with the content around it like any page section.
  display: flex;
  align-items: center;
  gap: 4px;
  // As wide as its options, also as a block or inside a flex or grid parent that would stretch it.
  width: fit-content;
  min-width: 0;
  max-width: 100%;
  padding: 4px;
  border-radius: 12px;
  background-color: var(--gs-filter-track-bg);
  overflow-x: auto;
  // Still scrolls by trackpad, wheel or swipe; the bar itself shows no scrollbar.
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  &--fade-start,
  &--fade-end {
    mask-image: linear-gradient(
      to right,
      transparent,
      #000 var(--gs-filter-fade-start),
      #000 calc(100% - var(--gs-filter-fade-end)),
      transparent
    );
  }

  &--fade-start {
    --gs-filter-fade-start: var(--gs-filter-fade);
  }

  &--fade-end {
    --gs-filter-fade-end: var(--gs-filter-fade);
  }

  &--dark {
    --gs-filter-active-bg: var(--ui-black);
    --gs-filter-active-color: var(--ui-white);
    --gs-filter-active-shadow: none;
  }

  &--light {
    --gs-filter-active-bg: var(--grey-scale-0);
    --gs-filter-active-color: var(--ui-black);
    --gs-filter-active-shadow: 0 1px 3px rgb(0 0 0 / 12%);
  }
}

.gs-filter__option {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border: 0;
  border-radius: 10px;
  background-color: transparent;
  color: var(--gs-filter-color);
  font-family: 'Cabin', sans-serif;
  font-size: 16px;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;

  &--active {
    background-color: var(--gs-filter-active-bg);
    color: var(--gs-filter-active-color);
    box-shadow: var(--gs-filter-active-shadow);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid var(--ui-green);
    outline-offset: 0;
  }
}

// Square options; same 40px bar height as the labelled filter.
.gs-filter--icon-only .gs-filter__option {
  justify-content: center;
  min-width: 32px;
  padding: 6px;
}
</style>
