<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * A calendar with a month button and a year button in its header: each opens its own list.
 * Built from Vuetify's date picker parts, whose own header has one button for both.
 */
const props = withDefaults(
  defineProps<{
    /** The picked date, or the dates of the range with `range`. */
    modelValue?: Date | Date[] | null
    /** Pick a range: the first click starts it, the second ends it. */
    range?: boolean
    /** The first day that can be picked. */
    min?: Date | string
    /** The last day that can be picked. */
    max?: Date | string
    /** Which days can be picked. */
    allowedDates?: (date: unknown) => boolean
  }>(),
  { modelValue: null, range: false, min: undefined, max: undefined, allowedDates: undefined },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: Date | Date[]): void
}>()

// Without a bound the year list stays near today instead of Vuetify's 150 years.
const YEARS_BACK = 10
const YEARS_AHEAD = 5

// A bound names a day. Vuetify greys out a day once `min` is after its midnight or `max` before
// it, so a bound that keeps a time (a `Date`, or a date-only string read as UTC midnight) would
// grey out its own day. Read `YYYY-MM-DD` as a local day, and stretch the bound over its whole day.
function toBoundDay(value: Date | string | undefined, edge: 'start' | 'end'): Date | undefined {
  if (!value) return undefined
  const ymd = typeof value === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(value) : null
  const date = ymd ? new Date(+ymd[1], +ymd[2] - 1, +ymd[3]) : new Date(value)
  if (Number.isNaN(date.getTime())) return undefined
  return edge === 'start'
    ? new Date(date.getFullYear(), date.getMonth(), date.getDate())
    : new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999)
}
const minDate = computed(() => toBoundDay(props.min, 'start'))
const maxDate = computed(() => toBoundDay(props.max, 'end'))
const dates = computed(() =>
  props.modelValue ? ([] as Date[]).concat(props.modelValue) : ([] as Date[]),
)
// The days grid shades the days it is given, so a range given by its two ends gets the days between.
const shownDates = computed(() => {
  const [first] = dates.value
  const last = dates.value[dates.value.length - 1]
  if (!props.range || dates.value.length < 2) return dates.value
  const days: Date[] = []
  for (const day = new Date(first); day <= last; day.setDate(day.getDate() + 1)) {
    days.push(new Date(day.getFullYear(), day.getMonth(), day.getDate()))
  }
  return days
})

function startingMonth(): Date {
  const first = dates.value[0] ?? new Date()
  if (minDate.value && first < minDate.value) return minDate.value
  if (maxDate.value && first > maxDate.value) return maxDate.value
  return first
}

const month = ref(startingMonth().getMonth())
const year = ref(startingMonth().getFullYear())
const view = ref<'days' | 'months' | 'years'>('days')

const monthName = computed(() =>
  new Intl.DateTimeFormat('en-GB', { month: 'long' }).format(new Date(year.value, month.value, 1)),
)
const today = new Date().getFullYear()
const firstYear = computed(() => minDate.value ?? new Date(today - YEARS_BACK, 0, 1))
const lastYear = computed(() => maxDate.value ?? new Date(today + YEARS_AHEAD, 11, 31))

const canGoBack = computed(
  () => !minDate.value || new Date(year.value, month.value, 1) > minDate.value,
)
const canGoForward = computed(
  () => !maxDate.value || new Date(year.value, month.value + 1, 1) <= maxDate.value,
)

function isAnyDayAllowed(from: Date, to: Date): boolean {
  if (!props.allowedDates) return true
  for (const day = new Date(from); day <= to; day.setDate(day.getDate() + 1)) {
    if (props.allowedDates(new Date(day))) return true
  }
  return false
}
const isMonthAllowed = (value: number) =>
  isAnyDayAllowed(new Date(year.value, value, 1), new Date(year.value, value + 1, 0))
const isYearAllowed = (value: number) =>
  isAnyDayAllowed(new Date(value, 0, 1), new Date(value, 11, 31))

function toggle(next: 'months' | 'years') {
  view.value = view.value === next ? 'days' : next
}

function step(by: number) {
  const next = new Date(year.value, month.value + by, 1)
  month.value = next.getMonth()
  year.value = next.getFullYear()
}

function pickMonth(value: number) {
  month.value = value
  view.value = 'days'
}

function pickYear(value: number) {
  year.value = value
  view.value = 'days'
}

// A menu that stays open on clicks inside it turns Enter into a move to the next button, so Enter
// would not pick a day. Keeping Enter in the calendar lets it press the focused button.
function keepEnter(event: KeyboardEvent) {
  event.stopPropagation()
}

function pickDays(value: unknown) {
  const picked = ([] as unknown[]).concat(value).map((day) => new Date(day as Date))
  if (!props.range) {
    if (picked[0]) emit('update:modelValue', picked[0])
    return
  }
  // Vuetify clears a range when its first day is clicked again. Here that click ends the range on
  // the same day, the way Vuetify ends any range: at the end of its last day.
  const [start] = dates.value
  if (!picked.length && dates.value.length === 1 && start) {
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate(), 23, 59, 59, 999)
    emit('update:modelValue', [start, end])
  } else emit('update:modelValue', picked)
}
</script>

<template>
  <v-sheet class="gs-calendar" rounded="lg" elevation="8" @keydown.enter="keepEnter">
    <div class="gs-calendar__header">
      <v-btn
        variant="text"
        rounded
        class="gs-calendar__month"
        data-testid="gs-calendar-month"
        :aria-expanded="view === 'months'"
        @click="toggle('months')"
      >
        {{ monthName }}
      </v-btn>
      <v-btn
        variant="text"
        rounded
        class="gs-calendar__year"
        data-testid="gs-calendar-year"
        :aria-expanded="view === 'years'"
        @click="toggle('years')"
      >
        {{ year }}
      </v-btn>
      <v-spacer />
      <!-- Hidden, not removed, outside the days so the header keeps its height. -->
      <div :class="['gs-calendar__steps', { 'gs-calendar__steps--hidden': view !== 'days' }]">
        <v-btn
          icon="mdi-chevron-left"
          variant="text"
          density="comfortable"
          aria-label="Previous month"
          data-testid="gs-calendar-prev"
          :disabled="!canGoBack"
          @click="step(-1)"
        />
        <v-btn
          icon="mdi-chevron-right"
          variant="text"
          density="comfortable"
          aria-label="Next month"
          data-testid="gs-calendar-next"
          :disabled="!canGoForward"
          @click="step(1)"
        />
      </div>
    </div>
    <div class="gs-calendar__body">
      <v-date-picker-months
        v-if="view === 'months'"
        :model-value="month"
        :year="year"
        :min="minDate"
        :max="maxDate"
        :allowed-months="isMonthAllowed"
        color="green"
        @update:model-value="pickMonth"
      />
      <v-date-picker-years
        v-else-if="view === 'years'"
        :model-value="year"
        :min="firstYear"
        :max="lastYear"
        :allowed-years="isYearAllowed"
        color="green"
        @update:model-value="pickYear"
      />
      <v-date-picker-month
        v-else
        :model-value="shownDates"
        :month="month"
        :year="year"
        :min="minDate"
        :max="maxDate"
        :multiple="range ? 'range' : false"
        :allowed-dates="allowedDates"
        color="green"
        weeks-in-month="static"
        @update:model-value="pickDays"
        @update:month="month = $event"
        @update:year="year = $event"
      />
    </div>
  </v-sheet>
</template>

<style scoped>
.gs-calendar {
  width: 328px;
  max-width: calc(100vw - 32px);
  padding-bottom: 8px;
}

.gs-calendar__header {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 12px 12px 4px 16px;
}

.gs-calendar__month,
.gs-calendar__year {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: normal;
  text-transform: none;
}

/* One height for the days, months and years, so the menu does not jump between them. */
.gs-calendar__body {
  height: 288px;
}

.gs-calendar__body :deep(.v-date-picker-months),
.gs-calendar__body :deep(.v-date-picker-years) {
  height: 100%;
}

.gs-calendar__steps--hidden {
  visibility: hidden;
}

.gs-calendar__month[aria-expanded='true'],
.gs-calendar__year[aria-expanded='true'] {
  background: rgb(0 0 0 / 6%);
}
</style>
