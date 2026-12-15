<script lang="ts" setup>
import GsActionCard from './GsActionCard.vue'
import GsInput from './GsInput.vue'
import GsTooltip from './GsTooltip.vue'
import { computed, onMounted, ref } from 'vue'
import { useLibraryTranslate } from '@/helpers/translate'
import type { Rule } from '@/helpers/validation.ts'

const { t } = useLibraryTranslate()

interface Preset {
  label: string
  value: number
  info?: string
}

defineOptions({ name: 'GsPresetInput' })

const props = defineProps<{
  presets: Preset[]
  modelValue: number
  prefix?: string
  postfix?: string
  inputLabel?: string
  inputPlaceholder?: string
  inputRules?: Rule[]
  inputHideDetails?: boolean
  prependInner?: string
}>()

const selectedIndex = computed(() => {
  return props.presets.findIndex((preset) => preset.value === props.modelValue)
})

const isCustom = ref<boolean>(false)

// The cards are one radio group with one tab stop: the focused card, else the checked one, else the first.
// Arrow keys move focus without checking, and Space or Enter checks: checking "Set your own" clears the
// value and focuses its input, so passing over it with the arrows must not check it.
const cards = ref<HTMLElement | null>(null)
const focusedIndex = ref(-1)
const tabStop = computed(() => {
  if (focusedIndex.value !== -1) return focusedIndex.value
  return isCustom.value ? props.presets.length : Math.max(selectedIndex.value, 0)
})
const STEPS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }

const radios = () =>
  Array.from(cards.value?.querySelectorAll<HTMLElement>(':scope > [role="radio"]') ?? [])

function onFocusin(event: FocusEvent) {
  focusedIndex.value = radios().findIndex((radio) => radio.contains(event.target as Node))
}

function onKeydown(event: KeyboardEvent) {
  const step = STEPS[event.key]
  const all = radios()
  const index = all.indexOf(event.target as HTMLElement)
  if (!step || index === -1) return
  event.preventDefault()
  all[(index + step + all.length) % all.length].focus()
}

onMounted(() => {
  isCustom.value = props.modelValue ? selectedIndex.value === -1 : false
})

const emit = defineEmits<{
  (e: 'update:model-value', value: number): void
}>()

function onCustomInput(val: string | number) {
  const num = typeof val === 'number' ? val : Number(val)
  emit('update:model-value', num)
}

function selectPreset(idx: number) {
  isCustom.value = false
  emit('update:model-value', props.presets[idx].value)
}

function setCustomValue() {
  isCustom.value = true
  emit('update:model-value', 0)
}
</script>

<template>
  <div class="gs-preset-input">
    <div
      ref="cards"
      class="gs-preset-input__cards"
      role="radiogroup"
      @focusin="onFocusin"
      @focusout="focusedIndex = -1"
      @keydown="onKeydown"
    >
      <GsActionCard
        v-for="(preset, idx) in props.presets"
        :key="preset.value"
        :aria-checked="selectedIndex === idx && !isCustom"
        :aria-label="preset.label"
        :selected="selectedIndex === idx && !isCustom"
        :tabindex="tabStop === idx ? 0 : -1"
        class="gs-preset-input__card"
        full-width
        padding="16px 24px"
        role="radio"
        @click="selectPreset(idx)"
      >
        <div class="gs-preset-input__card-content">
          <div class="gs-preset-input__card-label">
            {{ preset.label }}
            <GsTooltip
              v-if="preset.info"
              :text="preset.info"
              class="gs-preset-input__info"
            ></GsTooltip>
          </div>
          <div class="gs-preset-input__card-value">
            {{ props.prefix || '' }}{{ preset.value }}{{ props.postfix || '' }}
          </div>
        </div>
      </GsActionCard>
      <GsActionCard
        :aria-checked="isCustom"
        :aria-label="t('set_your_own')"
        :selected="isCustom"
        :tabindex="tabStop === props.presets.length ? 0 : -1"
        class="gs-preset-input__card"
        padding="16px 24px"
        role="radio"
        @click="setCustomValue"
      >
        <div class="gs-preset-input__card-content gs-preset-input__card-content--custom">
          <div class="gs-preset-input__card-label gs-preset-input__card-label--custom">
            {{ t('set_your_own') }}
          </div>
        </div>
      </GsActionCard>
    </div>
    <div v-if="isCustom" class="gs-preset-input__input-wrapper">
      <GsInput
        :hide-details="props.inputHideDetails ?? false"
        :label="props.inputLabel || ''"
        :model-value="props.modelValue"
        :placeholder="props.inputPlaceholder"
        :rules="props.inputRules"
        :type="'number'"
        autofocus
        @update:model-value="onCustomInput"
      >
        <template v-if="prependInner" #prepend-inner>
          <strong>{{ prependInner }}</strong>
        </template>
      </GsInput>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.gs-preset-input {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__cards {
    display: flex;
    gap: 24px;
    width: 100%;

    @media (max-width: 960px) {
      flex-direction: column;
      gap: 12px;
    }
  }

  &__card {
    flex: 1 1 0;
    min-width: 160px;
    min-height: 92px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__card-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    font-family: 'Cabin', sans-serif;
    font-size: 18px;
    font-weight: 700;

    &--custom {
      align-items: center;
      width: 100%;
      justify-content: center;
    }
  }

  &__card-label {
    display: flex;
    align-items: center;
    font-family: 'Cabin', sans-serif;
    font-size: 18px;
    font-weight: 700;
    font-style: normal;
    line-height: normal;

    &--custom {
      justify-content: center;
      width: 100%;
    }
  }

  &__info {
    margin-left: 6px;
    cursor: pointer;
  }

  &__card-value {
    font-family: 'Cabin', sans-serif;
    font-size: 24px;
    font-weight: 700;
    font-style: normal;
    line-height: normal;
    text-align: center;
  }

  &__input-wrapper {
    margin-top: 8px;
    width: 100%;
  }

  &__input-prefix,
  &__input-postfix {
    font-family: 'Cabin', sans-serif;
    font-size: 20px;
    margin-right: 4px;
  }
}
</style>
