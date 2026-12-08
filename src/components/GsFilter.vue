<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import GsCalendar from './GsCalendar.vue'

export interface GsFilterCategory {
  title: string
  value: string
  disabled?: boolean
  activeColor?: string
  /** Picks a date ('single') or a date range ('range') from a calendar before it is selected. */
  date?: 'single' | 'range'
}

const props = withDefaults(
  defineProps<{
    modelValue?: string
    categories: GsFilterCategory[]
    variant?: 'dark' | 'light'
    /** The date or range picked for a date option (`v-model:date`). */
    date?: Date | Date[] | null
    /** The first day the date option's calendar offers. */
    minDate?: Date | string
    /** The last day the date option's calendar offers. */
    maxDate?: Date | string
    /** Which days the date option's calendar offers. */
    allowedDates?: (date: unknown) => boolean
    loading?: boolean
    // Show only each option's icon slot; the title becomes the option's accessible name and tooltip.
    iconOnly?: boolean
  }>(),
  {
    variant: 'dark',
    date: null,
    minDate: undefined,
    maxDate: undefined,
    allowedDates: undefined,
    loading: false,
    iconOnly: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'update:date', value: Date | Date[]): void
}>()

defineSlots<{
  icon?(props: { category: GsFilterCategory; active: boolean }): unknown
}>()

function select(category: GsFilterCategory, event: MouseEvent) {
  if (category.date) return openCalendar(category, event.currentTarget as HTMLElement)
  if (category.value === props.modelValue) return
  emit('update:modelValue', category.value)
}

// A date option opens a calendar, also when it is already selected, so its dates can change.
// It is selected only once a date, or both ends of a range, are picked.
const calendarCategory = ref<GsFilterCategory | null>(null)
const calendarTarget = ref<HTMLElement>()
const pickedDates = ref<Date | Date[] | null>(null)

const hasDateOption = computed(() => props.categories.some((category) => category.date))

const isCalendarOpen = computed({
  get: () => !!calendarCategory.value,
  set: (open) => {
    if (!open) calendarCategory.value = null
  },
})

function openCalendar(category: GsFilterCategory, target: HTMLElement) {
  calendarTarget.value = target
  pickedDates.value = category.value === props.modelValue ? props.date : null
  calendarCategory.value = category
}

// Closing the calendar from inside it (Escape, or picking the dates) puts focus back on its
// option. The menu is only placed at the option (`target`), so Vuetify has no activator to return
// focus to, and focus would otherwise fall to the page.
watch(calendarCategory, (category, previous) => {
  if (category || !previous) return
  if (document.activeElement?.closest('.gs-filter__calendar')) {
    calendarTarget.value?.focus({ preventScroll: true })
  }
})

function pickDates(value: Date | Date[] | null) {
  const category = calendarCategory.value
  if (!category || !value) return
  pickedDates.value = value
  if (category.date === 'range' && (!Array.isArray(value) || value.length < 2)) return
  emit('update:date', value)
  if (category.value !== props.modelValue) emit('update:modelValue', category.value)
  calendarCategory.value = null
}

// While loading, each option is a placeholder pill of its own size, so the bar does not jump
// when the options appear. Without categories yet, three short pills hold the place.
const placeholders = computed(() =>
  props.categories.length
    ? props.categories
    : [1, 2, 3].map((n) => ({ title: '', value: `placeholder-${n}` })),
)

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

// The options replace the placeholders: bring the selected one into view and set the fades.
watch(
  () => props.loading,
  () => {
    revealActive('auto')
    updateFades()
  },
  { flush: 'post' },
)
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
    :aria-busy="loading || undefined"
    @scroll.passive="updateFades"
  >
    <template v-if="loading">
      <span
        v-for="category in placeholders"
        :key="category.value"
        class="gs-filter__option gs-filter__option--placeholder"
        aria-hidden="true"
      >
        <slot name="icon" :category="category" :active="false" />
        <span v-if="!iconOnly" class="gs-filter__title">{{ category.title }}</span>
      </span>
    </template>
    <template v-else>
      <button
        v-for="category in categories"
        :key="category.value"
        type="button"
        :class="[
          'gs-filter__option',
          { 'gs-filter__option--active': category.value === modelValue },
        ]"
        :style="
          category.activeColor ? { '--gs-filter-active-bg': category.activeColor } : undefined
        "
        :disabled="category.disabled"
        :aria-pressed="category.value === modelValue"
        :aria-label="iconOnly ? category.title : undefined"
        :title="iconOnly ? category.title : undefined"
        :aria-haspopup="category.date ? 'dialog' : undefined"
        :aria-expanded="category.date ? calendarCategory?.value === category.value : undefined"
        @click="select(category, $event)"
      >
        <slot name="icon" :category="category" :active="category.value === modelValue">
          <v-icon
            v-if="category.date"
            :icon="
              category.date === 'range' ? 'mdi-calendar-range-outline' : 'mdi-calendar-outline'
            "
            size="18"
          />
        </slot>
        <span v-if="!iconOnly" class="gs-filter__title">{{ category.title }}</span>
      </button>
    </template>
    <v-menu
      v-if="hasDateOption"
      v-model="isCalendarOpen"
      :target="calendarTarget"
      :close-on-content-click="false"
      location="bottom start"
    >
      <GsCalendar
        :model-value="pickedDates"
        :range="calendarCategory?.date === 'range'"
        :min="minDate"
        :max="maxDate"
        :allowed-dates="allowedDates"
        class="gs-filter__calendar"
        @update:model-value="pickDates"
      />
    </v-menu>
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

  &--placeholder {
    min-width: 72px;
    min-height: 32px;
    background:
      linear-gradient(90deg, transparent 0%, rgb(255 255 255 / 60%) 50%, transparent 100%) 0 0 /
        200% 100% no-repeat,
      rgb(255 255 255 / 45%);
    cursor: default;
    animation: gs-filter-shimmer 1.4s ease-in-out infinite;

    // Keeps the option's size; only the pill shows.
    > * {
      visibility: hidden;
    }

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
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

@keyframes gs-filter-shimmer {
  from {
    background-position:
      100% 0,
      0 0;
  }

  to {
    background-position:
      -100% 0,
      0 0;
  }
}
</style>
