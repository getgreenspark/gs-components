<script setup lang="ts">
import { computed, ref } from 'vue'
import { VCard, VCardText, VColorPicker, VIcon, VMenu, VTextField } from 'vuetify/components'
import { useLibraryTranslate } from '@/helpers/translate'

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

const { t } = useLibraryTranslate()

const placeholderText = computed(() => props.placeholder ?? t.value('select_a_color'))
const allowedColorModes = computed<GsColorMode[]>(() =>
  props.colorModes?.length ? props.colorModes : ['hex'],
)
const openLabel = computed(() =>
  props.modelValue
    ? t.value('color_picker_open', { color: props.modelValue })
    : t.value('color_picker_open_empty'),
)
const pickerLabel = computed(() =>
  props.label ? t.value('color_picker_for', { label: props.label }) : t.value('color_picker'),
)

const open = ref(false)

function openMenu() {
  if (!props.disabled) open.value = true
}

// The clear icon goes away with the value, so focus returns to the field instead of the page.
function clear(event: Event) {
  emit('update:modelValue', '')
  ;(event.currentTarget as HTMLElement).closest<HTMLElement>('.gs-color-picker')?.focus()
}
</script>

<template>
  <v-menu
    v-model="open"
    :close-on-content-click="false"
    :disabled="disabled"
    close-on-back
    location="top"
    min-width="0px"
    offset="15"
  >
    <template #activator="{ props: menuProps }">
      <div
        :aria-disabled="disabled || undefined"
        :aria-label="openLabel"
        :class="['gs-color-picker', { 'gs-color-picker-disabled': disabled }]"
        :tabindex="disabled ? -1 : 0"
        role="button"
        v-bind="menuProps"
        @click.stop
        @keydown.enter.prevent="openMenu"
        @keydown.space.prevent="openMenu"
      >
        <label v-if="label" class="gs-color-picker-label">{{ label }}</label>
        <!-- The wrapper is the one tab stop; the read-only input only shows the value. -->
        <v-text-field
          :aria-label="label || placeholderText"
          :disabled="disabled"
          :model-value="modelValue"
          :placeholder="placeholderText"
          flat
          readonly
          tabindex="-1"
          variant="outlined"
          @update:model-value="emit('update:modelValue', $event)"
        >
          <template #prepend>
            <div
              :style="{ backgroundColor: modelValue || '#FFFFFF' }"
              class="gs-color-picker-swatch"
            />
          </template>
          <template v-if="clearable && modelValue && !disabled" #append>
            <v-icon
              :aria-label="t('clear_color')"
              icon="mdi-close"
              role="button"
              size="small"
              tabindex="0"
              @click.stop="clear"
              @keydown.enter.prevent.stop="clear"
              @keydown.space.prevent.stop="clear"
            />
          </template>
        </v-text-field>
      </div>
    </template>

    <v-card>
      <v-card-text class="pa-0">
        <v-color-picker
          :aria-label="pickerLabel"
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
</style>
