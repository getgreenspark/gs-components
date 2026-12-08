<script setup lang="ts">
import { computed, ref } from 'vue'
import GsCalendar from './GsCalendar.vue'

// The dashboard's date field: one date, or a range with `range`. The dates are picked from the
// calendar, not typed. Other field props (label, clearable, rules, error…) pass through to the
// text field.
defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    modelValue?: Date | Date[] | null
    range?: boolean
    hideDetails?: boolean
    /** The first day that can be picked. */
    min?: Date | string
    /** The last day that can be picked. */
    max?: Date | string
    /** Which days can be picked. */
    allowedDates?: (date: unknown) => boolean
  }>(),
  {
    modelValue: null,
    range: false,
    hideDetails: true,
    min: undefined,
    max: undefined,
    allowedDates: undefined,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: Date | Date[] | null): void
}>()

const isOpen = ref(false)
// The first end of a range, held until the second end is picked.
const picked = ref<Date[] | null>(null)

// "8 December 2026", as the dashboard writes a date.
const longDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' })
const text = computed(() => {
  const dates = props.modelValue ? ([] as Date[]).concat(props.modelValue) : []
  if (!dates.length) return ''
  const first = longDate.format(new Date(dates[0]))
  if (!props.range || dates.length < 2) return first
  return `${first} - ${longDate.format(new Date(dates[dates.length - 1]))}`
})

function open(value: boolean) {
  isOpen.value = value
  picked.value = null
}

function pick(value: Date | Date[]) {
  if (Array.isArray(value) && value.length < 2) {
    picked.value = value
    return
  }
  emit('update:modelValue', value)
  open(false)
}
</script>

<template>
  <v-menu
    :model-value="isOpen"
    :close-on-content-click="false"
    location="bottom start"
    @update:model-value="open"
  >
    <template #activator="{ props: activator }">
      <v-text-field
        v-bind="{ ...$attrs, ...activator }"
        :model-value="text"
        :hide-details="hideDetails"
        class="gs-date-input"
        color="green"
        :prepend-inner-icon="range ? 'mdi-calendar-range-outline' : 'mdi-calendar-outline'"
        variant="outlined"
        readonly
        @update:model-value="
          (value: string | null) => value || emit('update:modelValue', range ? [] : null)
        "
      />
    </template>
    <GsCalendar
      :model-value="picked ?? modelValue"
      :range="range"
      :min="min"
      :max="max"
      :allowed-dates="allowedDates"
      @update:model-value="pick"
    />
  </v-menu>
</template>
