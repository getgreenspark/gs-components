<script lang="ts" setup>
import { computed, mergeProps, ref } from 'vue'

const props = defineProps<{
  text: string
  variant?: 'light' | 'dark'
  placement?: 'top' | 'bottom' | 'left' | 'right'
  iconSize?: 16 | 20 | 24
}>()

const variantClass = computed(() =>
  props.variant === 'light' ? 'gs-tooltip--light' : 'gs-tooltip--dark',
)
const tooltipLocation = computed(() => props.placement || 'top')

const isOpen = ref(false)

// A finger or pen cannot hover, so a tap that lands on no action (not the activator, a control inside it,
// nor one around it) shows or hides the text instead. A tap or click on an action is left to the action.
let pointerType = ''
const ACTION =
  'button, a[href], input, label, [role="button"], [role="radio"], [role="checkbox"], [role="switch"]'

const setPointerType = (event: PointerEvent) => (pointerType = event.pointerType)

const activatorProps = ({
  onMouseenter,
  ...tooltipProps
}: Record<string, unknown>): Record<string, unknown> =>
  mergeProps(tooltipProps, {
    onPointerenter: setPointerType,
    onPointerdown: setPointerType,
    // A browser sends a `mouseenter` for a tap too. Vuetify ignores it only where the event has
    // `sourceCapabilities`, which Safari and Firefox do not, so the tap would open the tooltip there.
    onMouseenter: (event: MouseEvent) => {
      if (pointerType === 'touch') return
      ;(onMouseenter as ((event: MouseEvent) => void) | undefined)?.(event)
    },
    onClick: (event: MouseEvent) => {
      const tapped = pointerType === 'touch' || pointerType === 'pen'
      pointerType = ''
      // From the tapped element up: a control inside the activator, the activator, or an action around it.
      const tappedEl = event.target instanceof Element ? event.target : event.currentTarget
      if (tapped && !(tappedEl as Element | null)?.closest(ACTION)) isOpen.value = !isOpen.value
    },
  })
</script>

<template>
  <div class="gs-tooltip">
    <!-- No z-index above the overlays: a tooltip opened inside a dialog or side sheet already goes above it, as
         Vuetify stacks it on the top overlay. Only the default info icon opens the tooltip on a mouse click: that is all its click does. A tap opens any activator that is not an action. -->
    <v-tooltip
      :model-value="isOpen"
      :class="[variantClass]"
      :interactive="true"
      :location="tooltipLocation"
      :open-on-click="!$slots.activator"
      close-delay="100"
      height="auto"
      max-width="250px"
      open-delay="100"
      width="auto"
      z-index="2"
      @update:model-value="isOpen = $event"
    >
      <template #activator="{ props }">
        <template v-if="$slots.activator">
          <slot :props="activatorProps(props)" name="activator" />
        </template>
        <template v-else>
          <div class="gs-tooltip__icon-wrapper" v-bind="props">
            <v-icon
              :icon="'mdi-information-outline'"
              :size="iconSize || 16"
              class="gs-tooltip__icon"
            />
          </div>
        </template>
      </template>
      <div class="gs-tooltip__popup">{{ props.text }}</div>
    </v-tooltip>
  </div>
</template>

<style lang="scss" scoped>
.gs-tooltip__popup {
  font-family: 'Cabin', sans-serif !important;
  font-size: 14px !important;
  font-style: normal !important;
  font-weight: 400 !important;
  line-height: 20px !important;
  padding: 4px 8px !important;
}

.gs-tooltip {
  &--dark {
    :deep(.v-overlay__content),
    :deep(.v-tooltip__arrow) {
      background: var(--ui-black) !important;
      color: var(--gray-light-FF) !important;
      padding: 0 !important;
      box-shadow: 0 3px 6px -3px rgba(23, 24, 24, 0.08);
    }
  }

  &--light {
    :deep(.v-overlay__content),
    :deep(.v-tooltip__arrow) {
      background: var(--gray-light-FF) !important;
      color: var(--ui-black) !important;
      padding: 0 !important;
      box-shadow: 0 3px 6px -3px rgba(23, 24, 24, 0.08);
    }
  }
}
</style>
