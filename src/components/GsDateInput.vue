<script setup lang="ts">
import { VDateInput } from 'vuetify/labs/VDateInput'

// The dashboard's date field: one date, or a range with `range`. Other field props (label,
// clearable, readonly, allowed-dates, min, max…) pass through to Vuetify's date input.
defineOptions({ inheritAttrs: false })

withDefaults(
  defineProps<{
    modelValue?: Date | Date[] | null
    range?: boolean
    hideDetails?: boolean
  }>(),
  {
    modelValue: null,
    range: false,
    hideDetails: true,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: Date | Date[] | null): void
}>()

// "8 December 2026", as the dashboard writes a date.
const longDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' })
const formatLongDate = (date: unknown): string =>
  longDate.format(new Date(date as string | number | Date))
</script>

<template>
  <VDateInput
    v-bind="$attrs"
    :model-value="modelValue"
    :multiple="range ? 'range' : false"
    :display-format="formatLongDate"
    :hide-details="hideDetails"
    class="gs-date-input"
    color="green"
    prepend-icon=""
    :prepend-inner-icon="range ? 'mdi-calendar-range-outline' : 'mdi-calendar-outline'"
    variant="outlined"
    @update:model-value="
      (value: unknown) => emit('update:modelValue', value as Date | Date[] | null)
    "
  />
</template>
