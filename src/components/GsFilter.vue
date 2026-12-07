<script setup lang="ts">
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
  }>(),
  {
    variant: 'dark',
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
</script>

<template>
  <div :class="['gs-filter', `gs-filter--${variant}`]" role="group">
    <button
      v-for="category in categories"
      :key="category.value"
      type="button"
      :class="['gs-filter__option', { 'gs-filter__option--active': category.value === modelValue }]"
      :style="category.activeColor ? { '--gs-filter-active-bg': category.activeColor } : undefined"
      :disabled="category.disabled"
      :aria-pressed="category.value === modelValue"
      @click="select(category)"
    >
      <slot name="icon" :category="category" :active="category.value === modelValue" />
      <span class="gs-filter__title">{{ category.title }}</span>
    </button>
  </div>
</template>

<style lang="scss" scoped>
.gs-filter {
  --gs-filter-track-bg: #e8e7e2;
  --gs-filter-color: var(--ui-dark-gray);

  display: inline-flex;
  align-items: center;
  gap: 4px;
  // As wide as its options, also inside a flex or grid parent that would stretch it.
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
  transition:
    background-color 0.2s ease-in-out,
    color 0.2s ease-in-out;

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
</style>
