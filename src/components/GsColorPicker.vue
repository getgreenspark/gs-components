<script setup lang="ts">
import { computed } from 'vue'
import { VCard, VCardText, VColorPicker, VIcon, VMenu, VTextField } from 'vuetify/components'
import { useTranslate } from '@tolgee/vue'

export type GsColorMode = 'rgb' | 'rgba' | 'hsl' | 'hsla' | 'hex' | 'hexa'

const props = withDefaults(
  defineProps<{
    label?: string
    placeholder?: string
    disabled?: boolean
    colorModes?: GsColorMode[]
    clearable?: boolean
    modelValue?: string
  }>(),
  {
    label: '',
    placeholder: undefined,
    disabled: false,
    colorModes: () => ['hex'],
    clearable: false,
    modelValue: '',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const { t } = useTranslate()

const placeholderText = computed(() => props.placeholder ?? t.value('select_a_color'))
const allowedColorModes = computed<GsColorMode[]>(() =>
  props.colorModes?.length ? props.colorModes : ['hex'],
)
</script>

<template>
  <v-menu :close-on-content-click="false" close-on-back location="top" min-width="0px" offset="15">
    <template #activator="{ props: menuProps }">
      <div
        :aria-label="`Open color picker. Current color: ${modelValue || 'white'}`"
        :class="['gs-color-picker', { 'gs-color-picker-disabled': disabled }]"
        role="button"
        tabindex="0"
        v-bind="menuProps"
        @click.stop
      >
        <label v-if="label" class="gs-color-picker-label">{{ label }}</label>
        <v-text-field
          :aria-label="label || placeholderText"
          :disabled="disabled"
          :model-value="modelValue"
          :placeholder="placeholderText"
          flat
          readonly
          variant="outlined"
          @update:model-value="emit('update:modelValue', $event)"
        >
          <template #prepend>
            <div
              :style="{ backgroundColor: modelValue || '#FFFFFF' }"
              class="gs-color-picker-swatch"
            >
              <span class="sr-only">{{ modelValue || 'white' }}</span>
            </div>
          </template>
          <template v-if="clearable && modelValue && !disabled" #append>
            <v-icon
              aria-label="Clear color selection"
              icon="mdi-close"
              role="button"
              size="small"
              tabindex="0"
              @click.stop="emit('update:modelValue', '')"
            />
          </template>
        </v-text-field>
      </div>
    </template>

    <v-card>
      <v-card-text class="pa-0">
        <v-color-picker
          :aria-label="`Color picker for ${label || 'color selection'}`"
          :model-value="modelValue"
          :modes="allowedColorModes"
          @update:model-value="emit('update:modelValue', $event)"
        />
      </v-card-text>
    </v-card>
  </v-menu>
</template>

<style lang="scss" scoped>
.gs-color-picker {
  min-width: 200px;
  width: 100%;
  cursor: pointer;
  margin-bottom: 10px;

  &.gs-color-picker-disabled {
    cursor: not-allowed;
    pointer-events: none;
  }

  :deep(.v-field) {
    border: 0;
  }

  :deep(.v-field__outline) {
    --v-field-border-width: 0px;
    display: none;
  }

  :deep(.v-field__input) {
    cursor: pointer;
    padding: 0;
  }

  :deep(.v-input) {
    border: 1px solid var(--gray-light-CD);
    border-radius: 4px;
    transition: border-color 0.2s ease;

    &:hover,
    &:focus-within {
      border-color: var(--ui-green);
    }
  }

  :deep(.v-input__prepend) {
    margin-right: 10px;
    padding-left: 16px;
  }

  :deep(.v-input__details) {
    display: none;
  }

  :deep(.v-input--horizontal .v-input__append) {
    margin-inline-end: 16px;
  }
}

.gs-color-picker-label {
  display: block;
  font-size: 16px;
  margin-bottom: 8px;
}

.gs-color-picker-swatch {
  // Anchors its screen-reader label: placed against a far-off ancestor instead, the label can
  // stretch a scroll container the picker sits in (a dialog body), leaving empty space below it.
  position: relative;
  cursor: pointer;
  height: 20px;
  width: 20px;
  border: 1px solid var(--gray-light-CD);
  outline: none;
  border-radius: 2px;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:focus-visible {
    outline: 2px solid var(--ui-green);
    outline-offset: 2px;
  }
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
