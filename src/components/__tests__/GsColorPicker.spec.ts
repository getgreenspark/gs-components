// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { computed } from 'vue'
import { createVuetify } from 'vuetify'
import { VColorPicker } from 'vuetify/components'

import GsColorPicker from '../GsColorPicker.vue'

vi.mock('@tolgee/vue', () => ({
  useTranslate: () => ({ t: computed(() => () => 'Select a color') }),
}))

// jsdom has neither; Vuetify's overlay positioning reads them when the menu opens.
vi.stubGlobal('visualViewport', undefined)
vi.stubGlobal(
  'ResizeObserver',
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
)

vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)

function mountPicker(props: Record<string, unknown> = {}) {
  return mount(GsColorPicker, {
    props,
    global: { plugins: [createVuetify()] },
    attachTo: document.body,
  })
}

describe('GsColorPicker', () => {
  it('shows the value, swatch colour and library placeholder', () => {
    const wrapper = mountPicker({ modelValue: '#3B755F' })
    const input = wrapper.get('input')

    expect((input.element as HTMLInputElement).value).toBe('#3B755F')
    expect(wrapper.get('.gs-color-picker-swatch').attributes('style')).toContain('rgb(59, 117, 95)')

    const empty = mountPicker()
    expect(empty.get('input').attributes('placeholder')).toBe('Select a color')
  })

  it('prefers an explicit placeholder and renders the label', () => {
    const wrapper = mountPicker({ placeholder: 'Pick one', label: 'Badge colour' })

    expect(wrapper.get('input').attributes('placeholder')).toBe('Pick one')
    expect(wrapper.get('.gs-color-picker-label').text()).toBe('Badge colour')
  })

  it('emits update:modelValue when the picker changes', async () => {
    const wrapper = mountPicker({ modelValue: '#FFFFFF' })
    await wrapper.get('.gs-color-picker').trigger('click')
    await flushPromises()

    const picker = wrapper.findComponent(VColorPicker)
    expect(picker.exists()).toBe(true)
    picker.vm.$emit('update:modelValue', '#000000')

    expect(wrapper.emitted('update:modelValue')).toEqual([['#000000']])
  })

  it('clears to an empty string when clearable and has a value', async () => {
    const wrapper = mountPicker({ modelValue: '#3B755F', clearable: true })

    await wrapper.get('[aria-label="Clear color selection"]').trigger('click')

    expect(wrapper.emitted('update:modelValue')).toEqual([['']])
  })

  it('hides the clear control without a value, when not clearable, or when disabled', () => {
    expect(
      mountPicker({ clearable: true }).find('[aria-label="Clear color selection"]').exists(),
    ).toBe(false)
    expect(
      mountPicker({ modelValue: '#fff' }).find('[aria-label="Clear color selection"]').exists(),
    ).toBe(false)
    expect(
      mountPicker({ modelValue: '#fff', clearable: true, disabled: true })
        .find('[aria-label="Clear color selection"]')
        .exists(),
    ).toBe(false)
  })

  it('disables the field and marks the wrapper disabled', () => {
    const wrapper = mountPicker({ disabled: true })

    expect(wrapper.get('.gs-color-picker').classes()).toContain('gs-color-picker-disabled')
    expect(wrapper.get('input').attributes('disabled')).toBeDefined()
  })
})
