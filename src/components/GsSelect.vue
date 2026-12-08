<script setup lang="ts">
// The compact select of the dashboard filter rows: an outlined Vuetify select, 40px high like GsFilter
// and the default GsButton, with no label and no details row. Props, events and slots pass through to v-select.
import { useSlots } from 'vue'

defineOptions({ name: 'GsSelect', inheritAttrs: false })

const slotNames: string[] = Object.keys(useSlots())
</script>

<template>
  <v-select class="gs-select" density="compact" hide-details variant="outlined" v-bind="$attrs">
    <template v-for="name in slotNames" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </v-select>
</template>

<style lang="scss" scoped>
.gs-select {
  flex: 0 0 auto;
  margin: 0;

  :deep(.v-field__input) {
    align-items: center;
    flex-wrap: nowrap;
    min-height: 40px;
    padding: 0 0 0 12px;
    overflow: hidden;
  }

  // Vuetify pins the field input to the top for a floating label. This control has no label.
  // The input sits after the 12px padding, so it must be 12px narrower than the field. A full-width input
  // overflows it, and focusing it on click scrolls the field sideways, shifting the text left.
  :deep(.v-field .v-field__input > input) {
    top: 0;
    width: calc(100% - 12px);
    height: 100%;
    line-height: 40px;
    padding-top: 0;
    padding-bottom: 0;
  }

  // Vuetify draws placeholders at the disabled opacity (0.38). Match the full-strength field labels.
  :deep(input::placeholder) {
    opacity: 1;
  }

  :deep(.v-field__append-inner) {
    align-items: center;
    padding-top: 0;
    padding-inline-end: 6px;
  }
}
</style>
