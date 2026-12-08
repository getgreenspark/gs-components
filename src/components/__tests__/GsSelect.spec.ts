// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createVuetify } from 'vuetify'
import { VSelect } from 'vuetify/components'

import GsSelect from '../GsSelect.vue'

function mountSelect(attrs: Record<string, unknown> = {}, slots: Record<string, string> = {}) {
  return mount(GsSelect, { attrs, slots, global: { plugins: [createVuetify()] } })
}

describe('GsSelect', () => {
  it('renders a compact outlined select without details and passes props through', () => {
    const select = mountSelect({
      modelValue: 'en',
      items: [{ title: 'English', value: 'en' }],
    }).getComponent(VSelect)

    expect(select.props('density')).toBe('compact')
    expect(select.props('variant')).toBe('outlined')
    expect(select.props('hideDetails')).toBe(true)
    expect(select.props('modelValue')).toBe('en')
  })

  it('forwards update:modelValue and slots', async () => {
    const onUpdate = vi.fn()
    const wrapper = mountSelect(
      {
        modelValue: 'en',
        items: [{ title: 'English', value: 'en' }],
        'onUpdate:modelValue': onUpdate,
      },
      { selection: '<b class="picked">picked</b>' },
    )

    wrapper.getComponent(VSelect).vm.$emit('update:modelValue', 'de')

    expect(onUpdate).toHaveBeenCalledWith('de')
    expect(wrapper.find('.picked').exists()).toBe(true)
  })
})
