<script lang="ts" setup>
import { computed } from 'vue'

defineOptions({
  name: 'GsTag',
})

type Color =
  | 'beige'
  | 'black'
  | 'pastel-green'
  | 'grey'
  | 'emerald-green'
  | 'soft-green'
  | 'soft-red'
  | 'status-green'
  | 'status-grey'

interface Props {
  label: string
  /**
   * The tag's colour. A status pill uses `status-green` (active, running), `soft-red` (an error the
   * user must act on) or `status-grey` (paused, disabled, ended), with `pill` and `bold`.
   */
  backgroundColor?: Color
  icon?: string
  bold?: boolean
  /** A fully rounded tag with more padding, e.g. for a row of chips. */
  pill?: boolean
  /** `small`: 12px text and tight padding, e.g. a note inside a tile. */
  size?: 'default' | 'small'
}

const props = withDefaults(defineProps<Props>(), {
  backgroundColor: 'pastel-green',
  icon: undefined,
  bold: false,
  pill: false,
  size: 'default',
})

const textColor = computed(() => {
  switch (props.backgroundColor) {
    case 'black':
      return 'var(--ui-white)'
    case 'soft-red':
      return '#b3261e'
    case 'status-green':
      return '#2c6e4f'
    case 'status-grey':
      return 'var(--grey-scale-100)'
    default:
      return 'var(--ui-black)'
  }
})

const iconColor = computed(() => {
  switch (props.backgroundColor) {
    case 'black':
      return 'var(--ui-white)'
    case 'grey':
    case 'soft-green':
      return 'var(--ui-black)'
    case 'soft-red':
      return '#b3261e'
    case 'status-green':
      return '#2c6e4f'
    case 'status-grey':
      return 'var(--grey-scale-100)'
    default:
      return 'var(--ui-green)'
  }
})
const computedBackgroundColor = computed(() => {
  switch (props.backgroundColor) {
    case 'black':
      return 'var(--ui-black)'
    case 'grey':
      return 'var(--grey-scale-200)'
    case 'beige':
      return 'var(--ui-beige)'
    case 'emerald-green':
      return 'var(--ui-emerald-green)'
    case 'soft-green':
      return 'var(--ui-green-soft)'
    case 'soft-red':
      return 'var(--ui-red-soft)'
    case 'status-green':
      return '#e3f1ea'
    case 'status-grey':
      return 'var(--gray-light-ED)'
    default:
      return 'var(--project-pastel-green)'
  }
})
</script>

<template>
  <div
    :style="{
      backgroundColor: `${computedBackgroundColor}`,
      gap: label ? (pill ? '6px' : '4px') : '0',
    }"
    :class="['gs-tag', { 'gs-tag--pill': pill, 'gs-tag--small': size === 'small' }]"
  >
    <v-icon
      v-if="icon && icon.startsWith('mdi')"
      :icon="icon"
      :size="'16px'"
      :style="{ color: iconColor }"
      class="gs-tag__icon"
    />
    <img
      v-else-if="icon && !icon.startsWith('mdi')"
      :src="icon"
      :style="{ width: '16px' }"
      alt=""
      class="gs-tag__icon"
    />
    <span :style="{ color: textColor, fontWeight: bold ? 'bold' : 'normal' }" class="gs-tag__label">
      {{ label }}
    </span>
  </div>
</template>

<style lang="scss" scoped>
.gs-tag {
  font-family: 'Cabin', sans-serif;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  border-radius: 8px;
  height: 25px;
  width: fit-content;
}

.gs-tag--pill {
  height: auto;
  padding: 6px 12px;
  border-radius: 999px;
}

.gs-tag--small {
  height: auto;
  padding: 2px 8px;

  .gs-tag__label {
    font-size: 12px;
    line-height: 16px;
  }
}

.gs-tag__icon {
  flex-shrink: 0;
}

.gs-tag__label {
  margin: 0;
  white-space: nowrap;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}
</style>
