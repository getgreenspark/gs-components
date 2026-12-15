// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import vuetify from '@/plugins/vuetify'

import GsComponents from '../../index'
import GsPresetInput from '../GsPresetInput.vue'

const mounted: VueWrapper[] = []

// As in an app: its own Vuetify and the library's plugin, with no translations of the app's.
function mountInput(modelValue = 20) {
  const wrapper = mount(GsPresetInput, {
    props: {
      modelValue,
      presets: [
        { label: 'Good', value: 10 },
        { label: 'Better', value: 20 },
      ],
      'onUpdate:modelValue': (value: number) => wrapper.setProps({ modelValue: value }),
    },
    attachTo: document.body,
    global: { plugins: [vuetify, GsComponents] },
  })
  mounted.push(wrapper)
  const radios = () => wrapper.findAll<HTMLElement>('[role="radio"]')
  return {
    wrapper,
    radios,
    attrs: (name: string) => radios().map((radio) => radio.attributes(name)),
  }
}

describe('GsPresetInput', () => {
  afterEach(() => {
    for (const wrapper of mounted.splice(0)) wrapper.unmount()
  })

  it("names its cards with the library's own strings", () => {
    const { attrs, radios } = mountInput()
    expect(attrs('aria-label')).toEqual(['Good', 'Better', 'Set your own'])
    expect(radios()[2]!.text()).toBe('Set your own')
  })

  it('is one radio group that says which card is checked, with that card as its tab stop', async () => {
    const { wrapper, radios, attrs } = mountInput()
    expect(attrs('aria-checked')).toEqual(['false', 'true', 'false'])
    expect(attrs('tabindex')).toEqual(['-1', '0', '-1'])

    await radios()[2]!.trigger('click')
    expect(attrs('aria-checked')).toEqual(['false', 'false', 'true'])
    expect(attrs('tabindex')).toEqual(['-1', '-1', '0'])
    expect(wrapper.emitted('update:model-value')).toEqual([[0]])
  })

  it('has its first card as the tab stop when none is checked', () => {
    expect(mountInput(0).attrs('tabindex')).toEqual(['0', '-1', '-1'])
  })

  it('moves focus and the tab stop with the arrow keys, and checks only on Space or Enter', async () => {
    const { wrapper, radios, attrs } = mountInput()
    radios()[1]!.element.focus()

    await radios()[1]!.trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(radios()[2]!.element)
    expect(attrs('tabindex')).toEqual(['-1', '-1', '0'])
    await radios()[2]!.trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(radios()[0]!.element)
    await radios()[0]!.trigger('keydown', { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(radios()[2]!.element)
    await radios()[2]!.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:model-value')).toBeUndefined()

    await radios()[0]!.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:model-value')).toEqual([[10]])
    expect(attrs('aria-checked')).toEqual(['true', 'false', 'false'])

    radios()[0]!.element.blur()
    await wrapper.setProps({ modelValue: 20 })
    expect(attrs('tabindex')).toEqual(['-1', '0', '-1'])
  })
})
