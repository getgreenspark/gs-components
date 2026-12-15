// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { VForm } from 'vuetify/components'
import { computed, defineComponent, nextTick, ref } from 'vue'

import GsAmountPicker from '../GsAmountPicker.vue'
import vuetify from '@/plugins/vuetify'

vi.mock('@/helpers/translate', () => {
  const strings: Record<string, string> = {
    amount_picker_other: 'Other',
    amount_picker_empty: 'Pick an amount',
  }
  return {
    useLibraryTranslate: () => ({ t: computed(() => (key: string) => strings[key] ?? key) }),
  }
})

const presets = [
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 4, label: '4' },
]

// Wired like v-model, so the picker sees its own updates come back as a parent would send them.
function mountPicker(props: Record<string, unknown> = {}, slots: Record<string, string> = {}) {
  const wrapper: ReturnType<typeof mount<typeof GsAmountPicker>> = mount(GsAmountPicker, {
    props: {
      modelValue: 0,
      presets,
      label: 'How many trees?',
      'onUpdate:modelValue': (value: number) => wrapper.setProps({ modelValue: value }),
      ...props,
    },
    slots,
    attachTo: document.body,
    global: { plugins: [vuetify] },
  })
  return wrapper
}

const buttons = (wrapper: ReturnType<typeof mountPicker>) => wrapper.findAll('button')
const other = (wrapper: ReturnType<typeof mountPicker>) => buttons(wrapper)[presets.length]
const field = (wrapper: ReturnType<typeof mountPicker>) => wrapper.find<HTMLInputElement>('input')
// Typed by hand so no native change event fires; a test of that event triggers it itself.
// A user types in a focused field, and the picker tells typing from a parent's change by it.
async function type(wrapper: ReturnType<typeof mountPicker>, value: string) {
  const input = field(wrapper)
  input.element.focus()
  input.element.value = value
  await input.trigger('input')
}
const updates = (wrapper: ReturnType<typeof mountPicker>) =>
  wrapper.emitted('update:modelValue') ?? []
const selects = (wrapper: ReturnType<typeof mountPicker>) => wrapper.emitted('select') ?? []

describe('GsAmountPicker', () => {
  it('puts the label-aside slot on the label row', () => {
    const wrapper = mountPicker({}, { 'label-aside': '<button data-testid="unit">Kg</button>' })
    const header = wrapper.find('.gs-amount-picker__header')
    expect(header.find('.gs-amount-picker__label').exists()).toBe(true)
    expect(header.find('[data-testid="unit"]').exists()).toBe(true)
  })

  describe('markup', () => {
    it('renders a group named by the label with one button per preset and Other', () => {
      const wrapper = mountPicker()
      const group = wrapper.get('[role="group"]')

      expect(group.attributes('aria-label')).toBe('How many trees?')
      expect(buttons(wrapper).map((button) => button.text())).toEqual(['1', '2', '4', 'Other'])
      expect(buttons(wrapper).every((button) => button.attributes('type') === 'button')).toBe(true)
      expect(group.attributes('style')).toContain('repeat(4, minmax(0, 1fr))')
    })

    it('marks only the selected preset as pressed', () => {
      const wrapper = mountPicker({ modelValue: 2 })

      expect(buttons(wrapper).map((button) => button.attributes('aria-pressed'))).toEqual([
        'false',
        'true',
        'false',
        'false',
      ])
    })

    it('labels the Other button, with an icon, from the otherLabel prop', () => {
      const wrapper = mountPicker({ otherLabel: 'Custom' })

      expect(other(wrapper).attributes('aria-label')).toBe('Custom')
      expect(other(wrapper).text()).toBe('Custom')
      expect(other(wrapper).find('.mdi-pencil-outline').exists()).toBe(true)
    })

    it('defaults the Other label to the translation', () => {
      expect(other(mountPicker()).attributes('aria-label')).toBe('Other')
    })

    it('renders the option slot after each preset label', () => {
      const wrapper = mountPicker(
        { modelValue: 2 },
        {
          option: `<template #option="{ preset, selected }"><i class="opt">{{ preset.value }}-{{ selected }}</i></template>`,
        },
      )

      expect(wrapper.findAll('.opt').map((el) => el.text())).toEqual([
        '1-false',
        '2-true',
        '4-false',
      ])
    })
  })

  describe('presets', () => {
    it('sets the value of a clicked preset and reports it as a preset selection', async () => {
      const wrapper = mountPicker()

      await buttons(wrapper)[1].trigger('click')

      expect(updates(wrapper)).toEqual([[2]])
      expect(selects(wrapper)).toEqual([[{ source: 'preset', value: 2 }]])
    })

    it('sets the value to 0 when the selected preset is clicked again', async () => {
      const wrapper = mountPicker({ modelValue: 2 })

      await buttons(wrapper)[1].trigger('click')

      expect(updates(wrapper)).toEqual([[0]])
      expect(selects(wrapper)).toEqual([])
    })

    it('turns Other off when a preset is clicked', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      expect(field(wrapper).exists()).toBe(true)

      await buttons(wrapper)[0].trigger('click')

      expect(field(wrapper).exists()).toBe(false)
      expect(updates(wrapper)).toEqual([[1]])
    })

    it('selects, rather than clears, a preset equal to the value while Other is on', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      await type(wrapper, '2')
      await wrapper.setProps({ modelValue: 2 })

      await buttons(wrapper)[1].trigger('click')

      expect(updates(wrapper).at(-1)).toEqual([2])
      expect(selects(wrapper)).toEqual([[{ source: 'preset', value: 2 }]])
    })
  })

  describe('Other', () => {
    it('opens the field and keeps the current value when clicked', async () => {
      const wrapper = mountPicker({ modelValue: 2 })

      await other(wrapper).trigger('click')

      expect(field(wrapper).exists()).toBe(true)
      expect(field(wrapper).element.value).toBe('2')
      // Opening the field changes no amount, so the parent hears nothing.
      expect(updates(wrapper)).toEqual([])
      expect(other(wrapper).attributes('aria-pressed')).toBe('true')
      expect(buttons(wrapper)[1].attributes('aria-pressed')).toBe('false')
    })

    it('opens an empty field when there is no value', async () => {
      const wrapper = mountPicker()

      await other(wrapper).trigger('click')

      expect(field(wrapper).element.value).toBe('')
      expect(updates(wrapper)).toEqual([])
    })

    it('clears the custom amount and closes the field when clicked while on', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      expect(field(wrapper).exists()).toBe(true)

      await other(wrapper).trigger('click')

      expect(field(wrapper).exists()).toBe(false)
      expect(updates(wrapper)).toEqual([[0]])
      expect(other(wrapper).attributes('aria-pressed')).toBe('false')
    })

    it('opens an empty field when turned on again after clearing', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await other(wrapper).trigger('click')
      await wrapper.setProps({ modelValue: 0 })
      await other(wrapper).trigger('click')

      expect(field(wrapper).element.value).toBe('')
    })

    it('focuses the field when the user turns Other on, but not on mount', async () => {
      const mounted = mountPicker({ modelValue: 3 })
      expect(document.activeElement).not.toBe(field(mounted).element)

      const wrapper = mountPicker({ modelValue: 2 })
      await other(wrapper).trigger('click')
      await nextTick()

      expect(document.activeElement).toBe(field(wrapper).element)
    })

    it('is on initially when the value is above 0 and matches no preset', () => {
      expect(field(mountPicker({ modelValue: 3 })).exists()).toBe(true)
      expect(field(mountPicker({ modelValue: 3 })).element.value).toBe('3')
    })

    it('is off initially for a preset value or no value', () => {
      expect(field(mountPicker({ modelValue: 2 })).exists()).toBe(false)
      expect(field(mountPicker({ modelValue: 0 })).exists()).toBe(false)
    })

    it('stays on when the typed value equals a preset', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '2')
      await wrapper.setProps({ modelValue: 2 })

      expect(field(wrapper).exists()).toBe(true)
      expect(other(wrapper).attributes('aria-pressed')).toBe('true')
      expect(buttons(wrapper)[1].attributes('aria-pressed')).toBe('false')
    })

    it('does not rewrite what is typed while the value follows it', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '1.0')
      await wrapper.setProps({ modelValue: 1 })

      expect(field(wrapper).element.value).toBe('1.0')
    })
  })

  describe('external changes', () => {
    it('follows a preset value set by the parent', async () => {
      const wrapper = mountPicker({ modelValue: 1 })

      await wrapper.setProps({ modelValue: 4 })

      expect(buttons(wrapper).map((button) => button.attributes('aria-pressed'))).toEqual([
        'false',
        'false',
        'true',
        'false',
      ])
    })

    it('turns Other on when the presets change so the value matches none', async () => {
      const wrapper = mountPicker({ modelValue: 2 })

      await wrapper.setProps({ presets: [{ value: 5, label: '5' }] })

      expect(buttons(wrapper)[1].attributes('aria-pressed')).toBe('true')
    })

    it('turns Other on when the parent sets a value that matches no preset', async () => {
      const wrapper = mountPicker({ modelValue: 1 })

      await wrapper.setProps({ modelValue: 7 })

      expect(field(wrapper).element.value).toBe('7')
      expect(other(wrapper).attributes('aria-pressed')).toBe('true')
    })

    it('does not turn Other on when the parent resets the value to 0', async () => {
      const wrapper = mountPicker({ modelValue: 1 })

      await wrapper.setProps({ modelValue: 0 })

      expect(field(wrapper).exists()).toBe(false)
    })

    it('shows the new value in the open field', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await wrapper.setProps({ modelValue: 9 })

      expect(field(wrapper).element.value).toBe('9')
    })

    it('selects a preset that arrives later and matches the value', async () => {
      const wrapper = mountPicker({ modelValue: 4, presets: [] })
      expect(field(wrapper).exists()).toBe(true)

      await wrapper.setProps({ presets })

      expect(other(wrapper).attributes('aria-pressed')).toBe('false')
      expect(buttons(wrapper)[2].attributes('aria-pressed')).toBe('true')
    })

    it('keeps rejected text when the parent passes equal presets in a new array', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      await wrapper.setProps({
        'onUpdate:modelValue': (value: number) =>
          wrapper.setProps({ modelValue: Number.isInteger(value) ? value : 0 }),
      })
      field(wrapper).element.focus()
      await type(wrapper, '1.3')
      await field(wrapper).trigger('blur')
      field(wrapper).element.blur()

      await wrapper.setProps({ presets: presets.map((preset) => ({ ...preset })) })

      expect(field(wrapper).element.value).toBe('1.3')
    })

    it('keeps a custom amount the parent will not clear', async () => {
      const wrapper = mountPicker({ modelValue: 7 })
      await wrapper.setProps({ 'onUpdate:modelValue': () => {} })

      await other(wrapper).trigger('click')
      await flushPromises()

      expect(other(wrapper).attributes('aria-pressed')).toBe('true')
      expect(field(wrapper).element.value).toBe('7')
    })

    it('shows a result slot the parent adds later', async () => {
      const Parent = defineComponent({
        components: { GsAmountPicker },
        setup: () => ({ withResult: ref(false), presets }),
        template: `<GsAmountPicker :model-value="2" :presets="presets">
          <template v-if="withResult" #result>picked</template>
        </GsAmountPicker>`,
      })
      const wrapper = mount(Parent, { global: { plugins: [vuetify] } })
      expect(wrapper.find('.gs-amount-picker__result').exists()).toBe(false)
      ;(wrapper.vm as unknown as { withResult: boolean }).withResult = true
      await nextTick()

      expect(wrapper.find('.gs-amount-picker__result').text()).toBe('picked')
    })
  })

  describe('typing', () => {
    it('emits the parsed number on every input', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '12')
      await type(wrapper, '12.5')

      expect(updates(wrapper)).toEqual([[12], [12.5]])
    })

    it('emits 0 for an emptied field', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '')

      expect(updates(wrapper)).toEqual([[0]])
    })

    it('emits 0 for a negative number and keeps it in the focused field', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      field(wrapper).element.focus()
      await type(wrapper, '-4')
      await wrapper.setProps({ modelValue: 0 })

      expect(updates(wrapper)).toEqual([[0]])
      expect(field(wrapper).element.value).toBe('-4')
    })

    it('emits 0 for an amount above max and keeps it in the field', async () => {
      const wrapper = mountPicker({ modelValue: 3, max: 100 })

      await type(wrapper, '500')

      expect(updates(wrapper)).toEqual([[0]])
      expect(field(wrapper).element.value).toBe('500')
    })

    it('emits 0 for an amount below a min above 0, and the amount itself at the bounds', async () => {
      const wrapper = mountPicker({ modelValue: 3, min: 1, max: 100 })

      await type(wrapper, '0.5')
      await type(wrapper, '1')
      await type(wrapper, '100')

      expect(updates(wrapper)).toEqual([[0], [1], [100]])
    })

    it('keeps a typed value the parent rejected while the field has focus', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      await wrapper.setProps({
        'onUpdate:modelValue': (value: number) =>
          wrapper.setProps({ modelValue: Number.isInteger(value) ? value : 0 }),
      })

      field(wrapper).element.focus()
      await type(wrapper, '1.3')

      expect(wrapper.props('modelValue')).toBe(0)
      expect(field(wrapper).element.value).toBe('1.3')
    })

    it('shows an amount the parent reset on its own while the field has focus', async () => {
      const wrapper = mountPicker({ modelValue: presets[1].value })
      await other(wrapper).trigger('click')
      await nextTick()

      field(wrapper).element.focus()
      await wrapper.setProps({ modelValue: 0 })
      await field(wrapper).trigger('blur')

      // An amount of 0 closes Other, so the empty state shows instead of a stale number.
      expect(field(wrapper).exists()).toBe(false)
      expect(other(wrapper).attributes('aria-pressed')).toBe('false')
    })

    it('follows a preset or 0 the parent sets while the field is not focused', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await wrapper.setProps({ modelValue: presets[1].value })
      expect(buttons(wrapper)[1].attributes('aria-pressed')).toBe('true')
      expect(other(wrapper).attributes('aria-pressed')).toBe('false')

      await wrapper.setProps({ modelValue: 0 })
      expect(field(wrapper).exists()).toBe(false)
      expect(wrapper.text()).toContain('Pick an amount')
    })

    it('reports the amount a parent clamped, checked by the rules against that amount', async () => {
      const wrapper = mountPicker({
        modelValue: 3,
        rules: [(value: number) => value <= 1000 || 'Too many'],
        'onUpdate:modelValue': (value: number) =>
          wrapper.setProps({ modelValue: Math.min(value, 1000) }),
      })

      await type(wrapper, '1200')
      await type(wrapper, '12000')
      await field(wrapper).trigger('keydown', { key: 'Enter' })
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 1000 }]])
      expect(field(wrapper).element.value).toBe('1000')

      await buttons(wrapper)[1].trigger('click')
      expect(selects(wrapper)).toEqual([
        [{ source: 'custom', value: 1000 }],
        [{ source: 'preset', value: presets[1].value }],
      ])
    })

    it('shows why a negative amount counts as none, with no rules given', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      // The field checks its rules on mount; a user types long after that check is done.
      await flushPromises()

      await type(wrapper, '-5')
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(updates(wrapper).at(-1)).toEqual([0])
      expect(field(wrapper).element.value).toBe('-5')
      expect(wrapper.find('.v-messages').text()).not.toBe('')
    })

    it('rejects a typed amount above max with a message, when no rule does', async () => {
      const wrapper = mountPicker({ modelValue: 3, max: 100 })

      await type(wrapper, '5000')
      await field(wrapper).trigger('keydown', { key: 'Enter' })
      await flushPromises()

      expect(selects(wrapper)).toEqual([])
      expect(wrapper.find('.v-messages').text()).not.toBe('')
    })

    it("shows the caller's rule before the max message", async () => {
      const wrapper = mountPicker({ modelValue: 3, max: 100, rules: [() => 'Too many'] })

      await type(wrapper, '5000')
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(wrapper.find('.v-messages').text()).toBe('Too many')
    })

    it('shows a message for text the number field cannot read, such as a decimal comma', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      const input = field(wrapper)
      input.element.focus()
      // A number field reads "2,5" as empty and flags it as bad input.
      Object.defineProperty(input.element, 'validity', { value: { badInput: true } })
      input.element.value = ''
      await input.trigger('input')
      await flushPromises()

      expect(updates(wrapper).at(-1)).toEqual([0])
      expect(wrapper.find('.v-messages').text()).not.toBe('')

      await input.trigger('blur')
      await flushPromises()
      expect(selects(wrapper)).toEqual([])
    })

    it('drops the unreadable-text message as soon as the field is cleared', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      const input = field(wrapper)
      // A valid amount first, so the rules run again when the unreadable text makes it 0.
      await type(wrapper, '5')
      await flushPromises()
      const validity = { badInput: true }
      Object.defineProperty(input.element, 'validity', { get: () => validity })
      input.element.value = ''
      await input.trigger('input')
      await flushPromises()
      expect(wrapper.text()).toContain('amount_picker_unreadable')

      validity.badInput = false
      await input.trigger('input')
      await flushPromises()

      expect(wrapper.text()).not.toContain('amount_picker_unreadable')
      expect(field(wrapper).attributes('aria-invalid')).not.toBe('true')
    })

    it('shows the rule error for new text that replaces unreadable text', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      await flushPromises()
      const input = field(wrapper)
      input.element.focus()
      const validity = { badInput: true }
      Object.defineProperty(input.element, 'validity', { get: () => validity })
      input.element.value = ''
      await input.trigger('input')
      await flushPromises()

      validity.badInput = false
      input.element.value = '-3'
      await input.trigger('input')
      await flushPromises()

      expect(wrapper.text()).not.toContain('amount_picker_unreadable')
      expect(wrapper.find('.v-messages').text()).not.toBe('')
      expect(input.attributes('aria-invalid')).toBe('true')
    })

    it('shows no error when the user leaves an Other field they did not type in', async () => {
      const wrapper = mountPicker({
        modelValue: 0,
        rules: [(value: number) => value > 0 || 'Required'],
      })
      await flushPromises()
      await other(wrapper).trigger('click')
      await flushPromises()
      expect(field(wrapper).exists()).toBe(true)

      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(wrapper.find('.v-messages').exists() && wrapper.find('.v-messages').text()).toBeFalsy()
      expect(field(wrapper).attributes('aria-invalid')).toBeUndefined()
    })

    it('names the field "Amount" when the label is empty', () => {
      const wrapper = mountPicker({ modelValue: 3, label: '' })
      expect(field(wrapper).attributes('aria-label')).toBe('amount_picker_amount')
    })

    it('drops the unreadable-text message once a preset replaces the text', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      const input = field(wrapper)
      input.element.focus()
      Object.defineProperty(input.element, 'validity', { value: { badInput: true } })
      input.element.value = ''
      await input.trigger('input')
      await flushPromises()

      await buttons(wrapper)[1].trigger('click')
      await other(wrapper).trigger('click')
      await flushPromises()

      expect(field(wrapper).element.value).toBe('2')
      expect(wrapper.text()).not.toContain('amount_picker_unreadable')
      expect(field(wrapper).attributes('aria-invalid')).not.toBe('true')
    })

    it('does not report an amount the user typed past while the rules ran', async () => {
      // The field and Vuetify (on blur) may both be checking: let every pending check pass.
      const pending: (() => void)[] = []
      const pass = () => pending.splice(0).forEach((resolve) => resolve())
      const slowRule = () => new Promise<boolean>((resolve) => pending.push(() => resolve(true)))
      const wrapper = mountPicker({ modelValue: 3, rules: [slowRule] })

      await type(wrapper, '15')
      await field(wrapper).trigger('keydown', { key: 'Enter' })
      await type(wrapper, '150')
      pass()
      await flushPromises()
      expect(selects(wrapper)).toEqual([])

      await field(wrapper).trigger('blur')
      pass()
      await flushPromises()
      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 150 }]])
    })

    it('commits a typed amount when a touch on the segment row ends before the blur', async () => {
      vi.useFakeTimers()
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '15')
      // On touch: pointerdown and pointerup come first, then the compatibility mousedown blurs.
      await wrapper.find('.gs-amount-picker__options').trigger('pointerdown')
      window.dispatchEvent(new Event('pointerup'))
      await field(wrapper).trigger('blur')
      vi.runAllTimers()
      vi.useRealTimers()
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 15 }]])
    })

    it('keeps a typed amount custom when the presets change to include it', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '8')
      await field(wrapper).trigger('blur')
      await wrapper.setProps({ presets: [...presets, { value: 8, label: '8' }] })

      // Other is the last segment, after the preset that was added.
      expect(buttons(wrapper)[presets.length].attributes('aria-pressed')).toBe('false')
      expect(buttons(wrapper)[presets.length + 1].attributes('aria-pressed')).toBe('true')
    })

    it('reports a typed amount when the press on a segment ends off it', async () => {
      vi.useFakeTimers()
      const wrapper = mountPicker({ modelValue: 3 })

      field(wrapper).element.focus()
      await type(wrapper, '12')
      await buttons(wrapper)[0].trigger('pointerdown')
      await field(wrapper).trigger('blur')
      window.dispatchEvent(new Event('pointerup'))
      vi.runAllTimers()
      vi.useRealTimers()
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 12 }]])
    })

    it('does not report an untyped amount after a preset was picked and Other reopened', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      field(wrapper).element.focus()
      await type(wrapper, '7')
      await buttons(wrapper)[0].trigger('pointerdown')
      await field(wrapper).trigger('blur')
      await buttons(wrapper)[0].trigger('click')
      await wrapper.setProps({ modelValue: presets[0].value })
      await other(wrapper).trigger('click')
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'preset', value: presets[0].value }]])
    })

    it('does not report an untyped amount after Other was cleared and reopened', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '7')
      await other(wrapper).trigger('click')
      await wrapper.setProps({ modelValue: 0 })
      await other(wrapper).trigger('click')
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([])
    })

    it('reports the amount the parent clamped a typed one to, and shows it on blur', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      await wrapper.setProps({
        'onUpdate:modelValue': (value: number) =>
          wrapper.setProps({ modelValue: Math.min(value, 1000) }),
      })

      field(wrapper).element.focus()
      await type(wrapper, '5000')
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 1000 }]])
      expect(field(wrapper).element.value).toBe('1000')
    })

    it('still reports a typed amount after a press on a segment turned into a scroll', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      field(wrapper).element.focus()
      await type(wrapper, '12')
      await buttons(wrapper)[0].trigger('pointerdown')
      await buttons(wrapper)[0].trigger('pointercancel')
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 12 }]])
    })

    it('does not report an untyped amount after a failed commit and a parent change', async () => {
      const wrapper = mountPicker({ modelValue: 3, rules: [(v: number) => v < 10 || 'Too many'] })

      await type(wrapper, '12')
      await field(wrapper).trigger('blur')
      await flushPromises()
      await wrapper.setProps({ modelValue: 7 })
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([])
    })

    it('reports once when Enter and the blur it causes both commit, with an async rule', async () => {
      const wrapper = mountPicker({ modelValue: 3, rules: [async () => true] })

      await type(wrapper, '12')
      await field(wrapper).trigger('keydown', { key: 'Enter' })
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 12 }]])
    })

    it('stops Enter from submitting a surrounding form', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      const event = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true })

      field(wrapper).element.dispatchEvent(event)

      expect(event.defaultPrevented).toBe(true)
    })

    it('does not report a custom selection on every keystroke', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '1')
      await type(wrapper, '12')

      expect(selects(wrapper)).toEqual([])
    })

    it('reports a custom selection when the field loses focus', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '12')
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 12 }]])
    })

    it('does not report an amount the user did not edit when the field loses focus', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([])
    })

    it('reports a custom selection on Enter, once until the user types again', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '12')
      await field(wrapper).trigger('keydown', { key: 'Enter' })
      await flushPromises()
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 12 }]])
    })

    it('does not report the native change of an arrow-key step', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '4')
      await field(wrapper).trigger('change')
      await flushPromises()

      expect(selects(wrapper)).toEqual([])
    })

    it('does not report a typed amount when the field is left by clicking Other to clear it', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      field(wrapper).element.focus()
      await type(wrapper, '7')
      await other(wrapper).trigger('pointerdown')
      await field(wrapper).trigger('blur')
      await other(wrapper).trigger('click')
      await flushPromises()

      expect(selects(wrapper)).toEqual([])
      expect(updates(wrapper).at(-1)).toEqual([0])
    })

    it('reports only the preset when the field is left by clicking a preset', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      field(wrapper).element.focus()
      await type(wrapper, '7')
      await buttons(wrapper)[0].trigger('pointerdown')
      await field(wrapper).trigger('blur')
      await buttons(wrapper)[0].trigger('click')
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'preset', value: presets[0].value }]])
    })

    // Shift+Tab from the field lands on Other, the last segment; jsdom moves no focus by itself.
    it('does not report a typed amount when the field is left by keyboard for Other, then Other is pressed', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '7')
      await field(wrapper).trigger('blur', { relatedTarget: other(wrapper).element })
      await other(wrapper).trigger('click')
      await flushPromises()

      expect(selects(wrapper)).toEqual([])
      expect(updates(wrapper).at(-1)).toEqual([0])
    })

    it('reports only the preset when the field is left by keyboard for a preset that is pressed', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '7')
      await field(wrapper).trigger('blur', { relatedTarget: other(wrapper).element })
      await other(wrapper).trigger('focusout', { relatedTarget: buttons(wrapper)[0].element })
      await buttons(wrapper)[0].trigger('click')
      await buttons(wrapper)[0].trigger('focusout', { relatedTarget: null })
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'preset', value: presets[0].value }]])
    })

    it('reports a typed amount once keyboard focus leaves the segments without a press', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '7')
      await field(wrapper).trigger('blur', { relatedTarget: other(wrapper).element })
      await other(wrapper).trigger('focusout', { relatedTarget: buttons(wrapper)[2].element })
      await flushPromises()
      expect(selects(wrapper)).toEqual([])

      await buttons(wrapper)[2].trigger('focusout', { relatedTarget: null })
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 7 }]])
    })

    it('keeps the edit open when keyboard focus comes back to the field from a segment', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '7')
      await field(wrapper).trigger('blur', { relatedTarget: other(wrapper).element })
      await other(wrapper).trigger('focusout', { relatedTarget: field(wrapper).element })
      await flushPromises()
      expect(selects(wrapper)).toEqual([])

      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 7 }]])
    })

    it('still reports a typed amount after a press on a segment while the field was not focused', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await other(wrapper).trigger('pointerdown')
      await type(wrapper, '7')
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 7 }]])
    })

    it('does not report a committed value of 0', async () => {
      const wrapper = mountPicker({ modelValue: 3 })

      await type(wrapper, '')
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([])
    })

    it('passes step, min, max, placeholder, aria-label and decimal input mode to the field', () => {
      const wrapper = mountPicker({
        modelValue: 3,
        step: 0.5,
        min: 1,
        max: 20,
        inputPlaceholder: 'Type a number',
        inputLabel: 'Number of trees',
      })
      const input = field(wrapper)

      expect(input.attributes()).toMatchObject({
        type: 'number',
        inputmode: 'decimal',
        step: '0.5',
        min: '1',
        max: '20',
        placeholder: 'Type a number',
        'aria-label': 'Number of trees',
      })
    })

    it('names the group and the field "Amount" when no label is given', () => {
      const wrapper = mountPicker({ modelValue: 3, label: undefined })

      expect(wrapper.find('[role="group"]').attributes('aria-label')).toBe('amount_picker_amount')
      expect(field(wrapper).attributes('aria-label')).toBe('amount_picker_amount')
    })

    it('names the field after the label by default', () => {
      expect(field(mountPicker({ modelValue: 3 })).attributes('aria-label')).toBe('How many trees?')
    })

    it('prevents the wheel from changing the focused field only', async () => {
      const wrapper = mountPicker({ modelValue: 3 })
      const input = field(wrapper)

      const unfocused = new WheelEvent('wheel', { cancelable: true })
      input.element.dispatchEvent(unfocused)
      expect(unfocused.defaultPrevented).toBe(false)

      input.element.focus()
      const focused = new WheelEvent('wheel', { cancelable: true })
      input.element.dispatchEvent(focused)
      expect(focused.defaultPrevented).toBe(true)
    })
  })

  describe('rows under the segments', () => {
    it('shows the result slot with the value while an amount is picked', () => {
      const wrapper = mountPicker(
        { modelValue: 2 },
        { result: `<template #result="{ value }"><b class="res">{{ value }}</b></template>` },
      )

      expect(wrapper.get('.gs-amount-picker__result .res').text()).toBe('2')
      expect(wrapper.find('.gs-amount-picker__empty').exists()).toBe(false)
    })

    it('shows the empty text while no amount is picked', () => {
      const wrapper = mountPicker({ emptyText: 'Choose how many' })

      expect(wrapper.get('.gs-amount-picker__empty').text()).toBe('Choose how many')
      expect(wrapper.find('.gs-amount-picker__result').exists()).toBe(false)
    })

    it('falls back to the translated empty text and prefers the empty slot', () => {
      expect(mountPicker().get('.gs-amount-picker__empty').text()).toBe('Pick an amount')

      const wrapper = mountPicker({ emptyText: 'x' }, { empty: '<em>Nothing yet</em>' })
      expect(wrapper.get('.gs-amount-picker__empty').text()).toBe('Nothing yet')
    })

    it('shows the field, unit and aside instead of the result or empty row while Other is on', () => {
      const wrapper = mountPicker(
        { modelValue: 3, unitLabel: 'trees' },
        {
          'field-aside': `<template #field-aside="{ value }"><b class="aside">{{ value }}!</b></template>`,
        },
      )

      expect(wrapper.find('.gs-amount-picker__result').exists()).toBe(false)
      expect(wrapper.find('.gs-amount-picker__empty').exists()).toBe(false)
      expect(wrapper.get('.gs-amount-picker__unit').text()).toBe('trees')
      expect(wrapper.get('.gs-amount-picker__aside .aside').text()).toBe('3!')
    })

    it('shows the result row again after a preset is picked', async () => {
      const wrapper = mountPicker({ modelValue: 3 }, { result: '<span class="res">Result</span>' })
      expect(wrapper.find('.res').exists()).toBe(false)

      await buttons(wrapper)[0].trigger('click')

      expect(wrapper.find('.res').exists()).toBe(true)
    })
  })

  describe('validation', () => {
    const tooBig = (value: number) => value <= 10 || 'Too many'
    const message = (wrapper: ReturnType<typeof mountPicker>) => wrapper.find('.v-messages')

    it('shows the message of the first failing rule once the user typed', async () => {
      const wrapper = mountPicker({ modelValue: 3, rules: [tooBig] })
      expect(wrapper.text()).not.toContain('Too many')

      await type(wrapper, '11')
      await flushPromises()

      expect(wrapper.findAll('.v-messages__message').map((el) => el.text())).toEqual(['Too many'])
      expect(field(wrapper).attributes('aria-invalid')).toBe('true')
      expect(message(wrapper).element.closest('[id]')?.id).toBe(
        field(wrapper).attributes('aria-describedby'),
      )
    })

    it('clears the message when the value passes', async () => {
      const wrapper = mountPicker({ modelValue: 3, rules: [tooBig] })

      await type(wrapper, '11')
      await flushPromises()
      await type(wrapper, '5')
      await flushPromises()

      expect(wrapper.text()).not.toContain('Too many')
      expect(field(wrapper).attributes('aria-invalid')).toBeUndefined()
    })

    it('does not report a committed custom value that fails a rule', async () => {
      const wrapper = mountPicker({ modelValue: 3, rules: [tooBig] })

      await type(wrapper, '11')
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([])
    })

    it('reports a committed custom value that passes the rules', async () => {
      const wrapper = mountPicker({ modelValue: 3, rules: [tooBig] })

      await type(wrapper, '5')
      await field(wrapper).trigger('blur')
      await flushPromises()

      expect(selects(wrapper)).toEqual([[{ source: 'custom', value: 5 }]])
    })
  })

  describe('inside a v-form', () => {
    const tooBig = (value: number) => value <= 10 || 'Too many'

    function mountForm() {
      const valid = ref<boolean | null>(null)
      const Host = defineComponent({
        components: { GsAmountPicker, VForm },
        setup() {
          const value = ref(3)
          return { value, valid, presets, rules: [tooBig] }
        },
        template: `
          <v-form v-model="valid">
            <GsAmountPicker v-model="value" :presets="presets" :rules="rules" label="Trees" />
          </v-form>
        `,
      })
      const wrapper = mount(Host, { attachTo: document.body, global: { plugins: [vuetify] } })
      return { wrapper, valid }
    }

    const typeIn = async (wrapper: ReturnType<typeof mountForm>['wrapper'], value: string) => {
      const input = wrapper.get<HTMLInputElement>('input')
      input.element.value = value
      await input.trigger('input')
      await flushPromises()
    }

    it('makes the form invalid while the custom value fails a rule, and valid once fixed', async () => {
      const { wrapper, valid } = mountForm()
      await flushPromises()
      expect(valid.value).not.toBe(false)

      await typeIn(wrapper, '11')
      expect(valid.value).toBe(false)

      await typeIn(wrapper, '5')
      expect(valid.value).toBe(true)
    })

    it('makes the form valid again when a preset is picked', async () => {
      const { wrapper, valid } = mountForm()
      await typeIn(wrapper, '11')
      expect(valid.value).toBe(false)

      await wrapper.findAll('button')[0].trigger('click')
      await flushPromises()

      expect(valid.value).toBe(true)
    })

    it('fails the form validate() while the field holds text it cannot read', async () => {
      const form = ref<InstanceType<typeof VForm> | null>(null)
      const Host = defineComponent({
        components: { GsAmountPicker, VForm },
        setup: () => ({ form, value: ref(3), presets }),
        template: `<v-form ref="form"><GsAmountPicker v-model="value" :presets="presets" label="Trees" /></v-form>`,
      })
      const wrapper = mount(Host, { attachTo: document.body, global: { plugins: [vuetify] } })
      await flushPromises()
      const input = wrapper.get<HTMLInputElement>('input')
      input.element.focus()
      Object.defineProperty(input.element, 'validity', { value: { badInput: true } })
      input.element.value = ''
      await input.trigger('input')
      await flushPromises()

      expect((await form.value!.validate()).valid).toBe(false)
      wrapper.unmount()
    })

    it('shows why a negative amount counts as none in a form that validates on blur', async () => {
      const Host = defineComponent({
        components: { GsAmountPicker, VForm },
        setup: () => ({ value: ref(3), presets }),
        template: `<v-form validate-on="blur"><GsAmountPicker v-model="value" :presets="presets" label="Trees" /></v-form>`,
      })
      const wrapper = mount(Host, { attachTo: document.body, global: { plugins: [vuetify] } })
      await flushPromises()
      const input = wrapper.get<HTMLInputElement>('input')
      input.element.focus()
      input.element.value = '-3'
      await input.trigger('input')
      await input.trigger('blur')
      await flushPromises()

      expect(wrapper.find('.v-messages').text()).not.toBe('')
      wrapper.unmount()
    })
    it('shows why a negative amount counts as none on Enter in a form that validates on submit', async () => {
      const Host = defineComponent({
        components: { GsAmountPicker, VForm },
        setup: () => ({ value: ref(3), presets }),
        template: `<v-form validate-on="submit"><GsAmountPicker v-model="value" :presets="presets" label="Trees" /></v-form>`,
      })
      const wrapper = mount(Host, { attachTo: document.body, global: { plugins: [vuetify] } })
      await flushPromises()
      const input = wrapper.get<HTMLInputElement>('input')
      input.element.focus()
      input.element.value = '-3'
      await input.trigger('input')
      await input.trigger('keydown', { key: 'Enter' })
      await flushPromises()

      expect(wrapper.find('.v-messages').text()).not.toBe('')
      wrapper.unmount()
    })
  })

  describe('disabled', () => {
    it('disables every button and the field', () => {
      const wrapper = mountPicker({ modelValue: 3, disabled: true })

      expect(buttons(wrapper).every((button) => button.attributes('disabled') !== undefined)).toBe(
        true,
      )
      expect(field(wrapper).attributes('disabled')).toBeDefined()
      expect(wrapper.classes()).toContain('gs-amount-picker--disabled')
    })

    it('emits nothing for clicks or typing', async () => {
      const wrapper = mountPicker({ modelValue: 3, disabled: true })

      await buttons(wrapper)[0].trigger('click')
      await other(wrapper).trigger('click')
      await type(wrapper, '9')
      await field(wrapper).trigger('blur')

      expect(wrapper.emitted()).not.toHaveProperty('update:model-value')
      expect(wrapper.emitted()).not.toHaveProperty('select')
    })
  })
})
