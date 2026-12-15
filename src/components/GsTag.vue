<script lang="ts" setup>
import { computed } from 'vue'
import type { GsTagStatus } from '@/helpers/interfaces'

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

// The colours a status sets, beside the ones a caller can pick.
type Palette = Color | 'status-green' | 'status-grey'

const STATUS_PALETTE: Record<GsTagStatus, Palette> = {
  active: 'status-green',
  error: 'soft-red',
  inactive: 'status-grey',
}

interface Props {
  label: string
  /** The tag's colour. Ignored when `status` is set. */
  backgroundColor?: Color
  /**
   * A status pill: sets the colour, the pill shape and bold text together, so a status looks the same
   * everywhere. `active` (running), `error` (the user must act on it), `inactive` (paused, disabled, ended).
   */
  status?: GsTagStatus
  icon?: string
  bold?: boolean
  /** A fully rounded tag with more padding, e.g. for a row of chips. */
  pill?: boolean
  /** `small`: 12px text and tight padding, e.g. a note inside a tile. */
  size?: 'default' | 'small'
}

const props = withDefaults(defineProps<Props>(), {
  backgroundColor: 'pastel-green',
  status: undefined,
  icon: undefined,
  bold: false,
  pill: false,
  size: 'default',
})

const palette = computed<Palette>(() =>
  props.status ? STATUS_PALETTE[props.status] : props.backgroundColor,
)
const isPill = computed(() => props.pill || !!props.status)
const isBold = computed(() => props.bold || !!props.status)

const textColor = computed(() => {
  switch (palette.value) {
    case 'black':
      return 'var(--ui-white)'
    case 'soft-red':
      return 'var(--ui-red-dark)'
    case 'status-green':
      return 'var(--ui-green-dark)'
    case 'status-grey':
      return 'var(--grey-scale-100)'
    default:
      return 'var(--ui-black)'
  }
})

const iconColor = computed(() => {
  switch (palette.value) {
    case 'black':
      return 'var(--ui-white)'
    case 'grey':
    case 'soft-green':
      return 'var(--ui-black)'
    // A status pill's icon takes its text colour.
    case 'soft-red':
    case 'status-green':
    case 'status-grey':
      return textColor.value
    default:
      return 'var(--ui-green)'
  }
})
const computedBackgroundColor = computed(() => {
  switch (palette.value) {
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
      return 'var(--ui-green-pale)'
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
      gap: label ? (isPill ? '6px' : '4px') : '0',
    }"
    :class="['gs-tag', { 'gs-tag--pill': isPill, 'gs-tag--small': size === 'small' }]"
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
    <span
      :style="{ color: textColor, fontWeight: isBold ? 'bold' : 'normal' }"
      class="gs-tag__label"
    >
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
