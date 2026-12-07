// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import GsDateInput from '../GsDateInput.vue'
import vuetify from '@/plugins/vuetify'

const march = new Date('2026-03-01')
const june = new Date('2026-06-30')

function mountInput(props: Partial<InstanceType<typeof GsDateInput>['$props']> = {}) {
  return mount(GsDateInput, { props, global: { plugins: [vuetify] } })
}

describe('GsDateInput', () => {
  it.each([
    ['a date', { modelValue: march }, '1 March 2026'],
    ['a range', { modelValue: [march, june], range: true }, '1 March 2026 - 30 June 2026'],
  ])('writes %s the way the dashboard does', (_, props, text) => {
    const wrapper = mountInput(props)

    expect(wrapper.find('input').element.value).toBe(text)
  })

  it('emits the dates the field picks', () => {
    const wrapper = mountInput({ range: true })

    wrapper.findComponent({ name: 'VDateInput' }).vm.$emit('update:modelValue', [march, june])

    expect(wrapper.emitted('update:modelValue')).toEqual([[[march, june]]])
  })

  it('passes field props such as a label through', () => {
    const wrapper = mountInput({ label: 'Dates' } as Partial<
      InstanceType<typeof GsDateInput>['$props']
    >)

    expect(wrapper.find('label').text()).toBe('Dates')
  })
})
