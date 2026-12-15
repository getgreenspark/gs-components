// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { computed } from 'vue'
import { createVuetify } from 'vuetify'
import { VColorPicker } from 'vuetify/components'

import GsColorPicker from '../GsColorPicker.vue'

vi.mock('@/helpers/translate', () => {
  const strings: Record<string, string> = {
    select_a_color: 'Select a color',
    clear_color: 'Clear color selection',
    color_picker_open: 'Open color picker. Current color: {color}',
    color_picker_open_empty: 'Open color picker. No color selected',
  }
  const t = (key: string, params: Record<string, string> = {}) =>
    (strings[key] ?? key).replace(/\{(\w+)\}/g, (_, name: string) => params[name] ?? '')
  return { useLibraryTranslate: () => ({ t: computed(() => t) }) }
})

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

// Pickers are attached to the page, and an open menu traps focus, so each test cleans up after itself.
const mounted: VueWrapper[] = []
afterEach(() => mounted.splice(0).forEach((wrapper) => wrapper.unmount()))

function mountPicker(props: Record<string, unknown> = {}) {
  const wrapper = mount(GsColorPicker, {
    props,
    global: { plugins: [createVuetify()] },
    attachTo: document.body,
  })
  mounted.push(wrapper)
  return wrapper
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

  it.each(['enter', 'space'])('opens with %s and is the only tab stop', async (key) => {
    const wrapper = mountPicker({ modelValue: '#3B755F' })
    expect(wrapper.get('input').attributes('tabindex')).toBe('-1')

    await wrapper.get('.gs-color-picker').trigger(`keydown.${key}`)
    await flushPromises()

    expect(wrapper.findComponent(VColorPicker).exists()).toBe(true)
  })

  it('cannot be focused or opened from the keyboard when disabled', async () => {
    const wrapper = mountPicker({ modelValue: '#3B755F', disabled: true })
    const field = wrapper.get('.gs-color-picker')

    expect(field.attributes('tabindex')).toBe('-1')
    expect(field.attributes('aria-disabled')).toBe('true')
    await field.trigger('keydown.enter')
    await field.trigger('keydown.down')
    await flushPromises()

    expect(wrapper.findComponent(VColorPicker).exists()).toBe(false)
  })

  it.each(['enter', 'space'])('clears with %s and moves focus back to the field', async (key) => {
    const wrapper = mountPicker({ modelValue: '#3B755F', clearable: true })

    await wrapper.get('[aria-label="Clear color selection"]').trigger(`keydown.${key}`)
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')).toEqual([['']])
    expect(document.activeElement).toBe(wrapper.get('.gs-color-picker').element)
    expect(wrapper.findComponent(VColorPicker).exists()).toBe(false)
  })

  it('names the current colour, or that none is picked, for screen readers', () => {
    expect(
      mountPicker({ modelValue: '#3B755F' }).get('.gs-color-picker').attributes('aria-label'),
    ).toBe('Open color picker. Current color: #3B755F')
    expect(mountPicker().get('.gs-color-picker').attributes('aria-label')).toBe(
      'Open color picker. No color selected',
    )
  })
})
