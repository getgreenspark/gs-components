<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { VIcon, VInput } from 'vuetify/components'
import { useLibraryTranslate } from '@/helpers/translate'
import type { Rule } from '@/helpers/validation.ts'

export interface GsAmountPreset {
  value: number
  label: string
}

defineOptions({ name: 'GsAmountPicker' })

const props = withDefaults(
  defineProps<{
    modelValue: number
    presets: GsAmountPreset[]
    /** The question above the row; also the accessible name of the row. */
    label?: string
    /** Text of the last segment, which opens the field. */
    otherLabel?: string
    /** Shown while no amount is picked, unless the `empty` slot is used. */
    emptyText?: string
    /** Accessible name of the field. Defaults to `label`. */
    inputLabel?: string
    inputPlaceholder?: string
    /** Text after the field, e.g. "trees". */
    unitLabel?: string
    /** Step of the arrow keys. A typed amount off the step is the caller's to reject, by a rule. */
    step?: number
    /** Lowest amount; one typed below it fails with a message and counts as no amount (0). */
    min?: number
    /**
     * Highest amount; one typed above it fails with a message, after the caller's rules, and
     * counts as no amount (0).
     */
    max?: number
    /**
     * Rules of the field, checked while it is open. The first message that fails shows under the
     * row, and a parent `v-form` is invalid while one fails.
     */
    rules?: Rule[]
    disabled?: boolean
  }>(),
  {
    label: undefined,
    otherLabel: undefined,
    emptyText: undefined,
    inputLabel: undefined,
    inputPlaceholder: undefined,
    unitLabel: undefined,
    step: 1,
    min: 0,
    max: undefined,
    rules: () => [],
    disabled: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
  (e: 'select', payload: { source: 'preset' | 'custom'; value: number }): void
}>()

defineSlots<{
  /** Follows the label of each preset, e.g. an icon. */
  option?(props: { preset: GsAmountPreset; selected: boolean }): unknown
  /** The row under the segments while an amount is picked. */
  result?(props: { value: number }): unknown
  /** The row under the segments while no amount is picked. */
  empty?(): unknown
  /** Sits at the end of the field, e.g. a total. */
  'field-aside'?(props: { value: number }): unknown
  /** Sits at the end of the label's row, e.g. a unit switch. */
  'label-aside'?(): unknown
}>()

const { t } = useLibraryTranslate()

const matchesPreset = (value: number) => props.presets.some((preset) => preset.value === value)

// A typed value that equals a preset never switches to that preset; only a click on Other turns it off.
const other = ref(props.modelValue > 0 && !matchesPreset(props.modelValue))

const otherText = computed(() => props.otherLabel ?? t.value('amount_picker_other'))
const emptyContent = computed(() => props.emptyText ?? t.value('amount_picker_empty'))
// The result slot is checked in the template: `slots` is not reactive, so a computed would
// keep a slot the parent added or removed later.
const showResult = computed(() => !other.value && props.modelValue > 0)
const showEmpty = computed(() => !other.value && props.modelValue <= 0)

function isSelected(preset: GsAmountPreset) {
  return !other.value && preset.value === props.modelValue
}

function pickPreset(preset: GsAmountPreset) {
  if (props.disabled) return
  optionChosen = true
  const toggleOff = isSelected(preset)
  other.value = false
  edited = false
  chosenOther = false
  unreadable.value = false
  const value = toggleOff ? 0 : preset.value
  emit('update:modelValue', value)
  if (value > 0) emit('select', { source: 'preset', value })
}

const input = ref<HTMLInputElement | null>(null)
// What the field shows, so typing "1." or "1.0" is not rewritten to the number it parses to.
const draft = ref(props.modelValue > 0 ? String(props.modelValue) : '')
const field = ref<InstanceType<typeof VInput> | null>(null)

const parse = (raw: string) => {
  const value = raw === '' ? 0 : Number(raw)
  return Number.isNaN(value) ? 0 : value
}

// Text a number field cannot parse ("2,5" where the browser wants "2.5"): the field reads it as
// empty, so it would pass as no amount without a word.
const unreadable = ref(false)

// Text the picker writes itself is always readable, so the error goes with the old text.
function showText(text: string) {
  draft.value = text
  unreadable.value = false
}

// Unreadable text and an empty field both read as 0, so the rules would not run again when one
// becomes the other. Check the new text, so the old error and the form's validity do not linger.
watch(unreadable, (now, before) => {
  if (before && !now) void nextTick(() => field.value?.validate())
})

// The library's rules are Vuetify rules; `Rule` is only looser about what a rule may return.
// An amount outside `min` and `max` always fails, so a typed amount says why it counts as none.
// Not the library's minValue and maxValue rules: that module starts its own Tolgee instance.
const inputRules = computed(
  () =>
    [
      // As a rule too, so a form's validate() and submit agree with the message the field shows.
      () => !unreadable.value || t.value('amount_picker_unreadable'),
      (value: number) => value >= props.min || t.value('rules.min_value', { limit: props.min }),
      ...props.rules,
      (value: number) =>
        props.max === undefined ||
        value <= props.max ||
        t.value('rules.max_value', { limit: props.max }),
    ] as InstanceType<typeof VInput>['rules'],
)

const parsedDraft = computed(() => parse(draft.value))

// A custom amount is chosen on Enter or when the field loses focus after an edit, not on each
// arrow-key step (which fires a native change event), and is reported once per edit.
// The parent updates `modelValue` as soon as it gets `update:modelValue`, as `v-model` does;
// a commit reports the amount it then holds, also when it clamped or rounded the typed one.
let edited = false
// The user opened Other or typed in it, so the amount stays custom even if it equals a preset.
let chosenOther = false
// The parent changed the amount while the field had focus and the user was not typing, so the
// field takes that amount when it loses focus.
let changedWhileFocused = false
// True from a press on a segment while the field has focus until that press ends. Leaving the
// field for a segment picks a preset or clears the amount, so the typed amount was not chosen.
// Safari does not focus a clicked button, so the blur's relatedTarget cannot tell.
let pressingOption = false
// A segment press ended in a click on a preset or on Other, or a keyboard press activated one.
let optionChosen = false

watch(
  () => props.modelValue,
  (value) => {
    // While the user types, the field is theirs: a parent that rejects the typed value sets
    // the amount to 0, and clearing the field then would erase what they are correcting.
    if (other.value && document.activeElement === input.value) {
      if (!edited) changedWhileFocused = true
      return
    }
    followParent(value)
  },
)

// The parent changed the amount on its own, so the typed text is no longer an edit, and the
// segments follow it: a preset or 0 closes Other, any other amount opens it.
function followParent(value: number) {
  edited = false
  chosenOther = false
  changedWhileFocused = false
  unreadable.value = false
  other.value = value > 0 && !matchesPreset(value)
  if (parse(draft.value) !== value) showText(value > 0 ? String(value) : '')
}

// Compared by value, so a parent that builds the presets on each render does not reset the field.
watch(
  () => props.presets.map((preset) => preset.value).join(','),
  () => {
    const value = props.modelValue
    if (value <= 0 || chosenOther) return
    other.value = !matchesPreset(value)
  },
)

async function toggleOther() {
  if (props.disabled) return
  optionChosen = true
  // A second click clears the custom amount, as a second click on a preset clears it.
  edited = false
  // Any text the field could not read is replaced, so its error goes with it.
  unreadable.value = false
  if (other.value) {
    chosenOther = false
    other.value = false
    showText('')
    emit('update:modelValue', 0)
    await nextTick()
    // A parent that keeps its amount keeps it custom.
    if (props.modelValue > 0 && !matchesPreset(props.modelValue)) {
      other.value = true
      showText(String(props.modelValue))
    }
    return
  }
  chosenOther = true
  // Opening the field does not change the amount, so the parent hears nothing until a keystroke.
  other.value = true
  await nextTick()
  input.value?.focus()
}

function onInput(event: Event) {
  if (props.disabled) return
  const target = event.target as HTMLInputElement
  const raw = target.value
  draft.value = raw
  edited = true
  chosenOther = true
  changedWhileFocused = false
  unreadable.value = target.validity.badInput
  // An amount outside min and max is no amount, so a total priced from the model never counts
  // it; the field keeps the text, and its rules say why.
  const value = parse(raw)
  emit('update:modelValue', inRange(value) ? value : 0)
}

function inRange(value: number) {
  return value >= props.min && (props.max === undefined || value <= props.max)
}

async function commit() {
  if (props.disabled || !edited) return
  // Once per edit, even when Enter and the blur it causes both commit.
  edited = false
  const value = props.modelValue
  // No amount to report. Show why typed text such as "-3" counts as none, whenever the form
  // itself validates.
  if (value <= 0) return void (await field.value?.validate())
  // Show an amount the parent clamped or rounded, so the rules check the amount it holds.
  if (parse(draft.value) !== value) {
    showText(String(value))
    await nextTick()
  }
  // A value that fails a rule is not an amount the user chose.
  const errors = await field.value?.validate()
  if (errors?.length) return
  // The user typed on while the rules ran: that edit is committed on its own.
  if (edited || props.modelValue !== value) return
  emit('select', { source: 'custom', value })
}

// The press on a segment has ended. On touch the field loses focus only after this.
let pressEnded = false

function onOptionPointerDown() {
  pressingOption = document.activeElement === input.value
  optionChosen = false
  pressEnded = false
  if (pressingOption) {
    window.addEventListener('pointerup', () => (pressEnded = true), { once: true })
  }
}

function leaveField() {
  if (edited) return void commit()
  if (changedWhileFocused) return followParent(props.modelValue)
  // Show an amount the parent clamped or changed while the field had focus. A rejected value
  // (0) keeps its text, so its error stays next to what the user typed.
  if (props.modelValue > 0 && parse(draft.value) !== props.modelValue) {
    showText(String(props.modelValue))
  }
}

const options = ref<HTMLElement | null>(null)
// Focus went from the field to a segment by keyboard (Shift+Tab). Pressing that segment picks a
// preset or clears the amount, as a click does, so the typed amount waits until focus leaves
// the segment row without a press.
let leftForSegment = false

function onBlur(event: FocusEvent) {
  const next = event.relatedTarget
  if (!pressingOption && next instanceof Node && options.value?.contains(next)) {
    leftForSegment = true
    optionChosen = false
    return
  }
  if (!pressingOption) return leaveField()
  // The press may still end off the segment (a drag away or a right-click), with no click.
  // The click comes after pointerup in the same task, so check once that task is done.
  const afterClick = () =>
    setTimeout(() => {
      pressingOption = false
      if (!optionChosen) leaveField()
    })
  // On touch the press has already ended, and its click follows the blur in the same task.
  if (pressEnded) return void afterClick()
  window.addEventListener('pointerup', afterClick, { once: true })
}

function onOptionsFocusOut(event: FocusEvent) {
  if (!leftForSegment) return
  const next = event.relatedTarget
  // Moving between segments is not leaving the row.
  if (next instanceof Node && options.value?.contains(next)) return
  leftForSegment = false
  // Back in the field, the user is still editing; its next blur commits.
  if (next === input.value) return
  if (!optionChosen) leaveField()
}

// A press that turned into a scroll never blurs the field.
function onOptionPointerCancel() {
  pressingOption = false
}

// A scroll over the focused field would otherwise step its number.
function onWheel(event: WheelEvent) {
  if (document.activeElement === input.value) event.preventDefault()
}
</script>

<template>
  <div :class="['gs-amount-picker', { 'gs-amount-picker--disabled': disabled }]">
    <div v-if="label || $slots['label-aside']" class="gs-amount-picker__header">
      <span v-if="label" class="gs-amount-picker__label">{{ label }}</span>
      <slot name="label-aside" />
    </div>
    <div
      class="gs-amount-picker__options"
      role="group"
      :aria-label="label || t('amount_picker_amount')"
      ref="options"
      :style="{ gridTemplateColumns: `repeat(${presets.length + 1}, minmax(0, 1fr))` }"
      @focusout="onOptionsFocusOut"
      @pointerdown="onOptionPointerDown"
      @pointercancel="onOptionPointerCancel"
    >
      <button
        v-for="preset in presets"
        :key="preset.value"
        type="button"
        :class="[
          'gs-amount-picker__option',
          { 'gs-amount-picker__option--selected': isSelected(preset) },
        ]"
        :aria-pressed="isSelected(preset)"
        :disabled="disabled"
        @click="pickPreset(preset)"
      >
        <span>{{ preset.label }}</span>
        <slot name="option" :preset="preset" :selected="isSelected(preset)" />
      </button>
      <button
        type="button"
        :class="['gs-amount-picker__option', { 'gs-amount-picker__option--selected': other }]"
        :aria-pressed="other"
        :aria-label="otherText"
        :disabled="disabled"
        @click="toggleOther"
      >
        <v-icon icon="mdi-pencil-outline" size="16" />
        <span>{{ otherText }}</span>
      </button>
    </div>

    <div v-if="showResult && $slots.result" class="gs-amount-picker__result">
      <slot name="result" :value="modelValue" />
    </div>
    <div v-else-if="showEmpty" class="gs-amount-picker__empty">
      <slot name="empty">{{ emptyContent }}</slot>
    </div>
    <!-- A VInput, so the rules take part in a parent v-form; its messages are the only error. -->
    <v-input
      v-else-if="other"
      ref="field"
      class="gs-amount-picker__validator"
      :model-value="parsedDraft"
      :rules="inputRules"
      :error-messages="unreadable ? t('amount_picker_unreadable') : undefined"
      :disabled="disabled"
      hide-details="auto"
    >
      <template #default="{ messagesId, isValid }">
        <div class="gs-amount-picker__field">
          <input
            ref="input"
            class="gs-amount-picker__input"
            type="number"
            inputmode="decimal"
            :value="draft"
            :step="step"
            :min="min"
            :max="max"
            :placeholder="inputPlaceholder"
            :disabled="disabled"
            :aria-label="inputLabel || label || t('amount_picker_amount')"
            :aria-invalid="isValid.value === false ? true : undefined"
            :aria-describedby="isValid.value === false ? messagesId.value : undefined"
            @input="onInput"
            @keydown.enter.prevent="commit"
            @blur="onBlur"
            @wheel="onWheel"
          />
          <span v-if="unitLabel" class="gs-amount-picker__unit">{{ unitLabel }}</span>
          <div v-if="$slots['field-aside']" class="gs-amount-picker__aside">
            <slot name="field-aside" :value="modelValue" />
          </div>
        </div>
      </template>
    </v-input>
  </div>
</template>

<style lang="scss" scoped>
.gs-amount-picker {
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: var(--ui-black);
  font-family: 'Cabin', sans-serif;

  &--disabled {
    opacity: 0.6;
  }
}

.gs-amount-picker__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  // The label takes the start and label-aside the end, also when there is no label.
  justify-content: flex-end;
  gap: 8px 12px;
}

.gs-amount-picker__label {
  margin-right: auto;
  font-size: 16px;
  font-weight: 700;
}

.gs-amount-picker__options {
  display: grid;
  overflow: hidden;
  border: 1px solid #c9d5d0;
  border-radius: 12px;
}

.gs-amount-picker__option {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 52px;
  border: 0;
  background: #fff;
  box-shadow: inset -1px 0 0 #c9d5d0;
  color: var(--ui-black);
  font-family: inherit;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;

  &:last-child {
    box-shadow: none;
  }

  &--selected {
    background: var(--ui-green);
    box-shadow: none;
    color: #fff;
  }

  &:focus-visible {
    outline: 2px solid var(--ui-green);
    outline-offset: -4px;
  }

  &--selected:focus-visible {
    outline-color: #fff;
  }

  &:disabled {
    cursor: not-allowed;
  }
}

.gs-amount-picker__result {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-sizing: border-box;
  min-height: 56px;
  padding: 0 16px;
  border-radius: 12px;
  background: var(--gs-amount-picker-result-bg, var(--ui-green-soft));
}

.gs-amount-picker__empty {
  display: flex;
  align-items: center;
  min-height: 56px;
  padding: 0 16px;
  border: 1px dashed #c9d5d0;
  border-radius: 12px;
  color: #5b6b73;
  font-size: 16px;
}

.gs-amount-picker__validator {
  // The picker has its own gap; the message sits close under the field.
  :deep(.v-input__details) {
    min-height: 0;
    padding: 4px 0 0;
  }
}

.gs-amount-picker__field {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  box-sizing: border-box;
  min-height: 56px;
  padding: 0 16px 0 6px;
  border: 2px solid var(--ui-green);
  border-radius: 12px;
  background: #fff;
}

.gs-amount-picker__input {
  flex: 1 1 auto;
  min-width: 0;
  height: 44px;
  padding: 0 10px;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--ui-black);
  font-family: inherit;
  font-size: 18px;
  font-weight: 700;

  &::placeholder {
    color: #5b6b73;
    font-weight: 400;
  }
}

.gs-amount-picker__unit {
  color: #45555e;
  font-size: 16px;
}

.gs-amount-picker__aside {
  margin-left: auto;
  text-align: right;
}
</style>
