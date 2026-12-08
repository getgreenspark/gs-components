// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { nextTick } from 'vue'

import GsDateInput from '../GsDateInput.vue'
import vuetify from '@/plugins/vuetify'

const march = new Date('2026-03-01')
const june = new Date('2026-06-30')

// The calendar opens in an overlay that jsdom cannot place; render the field and its content in line.
const VMenu = {
  props: ['modelValue'],
  emits: ['update:modelValue'],
  template: `<div>
    <slot name="activator" :props="{ onClick: () => $emit('update:modelValue', true) }" />
    <div v-if="modelValue"><slot /></div>
  </div>`,
}

function mountInput(props: Partial<InstanceType<typeof GsDateInput>['$props']> = {}) {
  return mount(GsDateInput, { props, global: { plugins: [vuetify], stubs: { VMenu } } })
}
const calendar = (wrapper: ReturnType<typeof mountInput>) =>
  wrapper.findComponent({ name: 'GsCalendar' })

describe('GsDateInput', () => {
  it.each([
    ['a date', { modelValue: march }, '1 March 2026'],
    ['a range', { modelValue: [march, june], range: true }, '1 March 2026 - 30 June 2026'],
  ])('writes %s the way the dashboard does', (_, props, text) => {
    const wrapper = mountInput(props)

    expect(wrapper.find('input').element.value).toBe(text)
  })

  it('opens the calendar on click and emits a range once both ends are picked', async () => {
    const wrapper = mountInput({ range: true })

    await wrapper.find('.v-field').trigger('click')
    calendar(wrapper).vm.$emit('update:modelValue', [march])
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()

    calendar(wrapper).vm.$emit('update:modelValue', [march, june])
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[[march, june]]])
    expect(calendar(wrapper).exists()).toBe(false)
  })

  it.each([
    ['a date', {}, null],
    ['a range', { range: true }, []],
  ])('clears %s to an empty value', async (_, props, empty) => {
    const wrapper = mountInput({ ...props, clearable: true } as Partial<
      InstanceType<typeof GsDateInput>['$props']
    >)

    wrapper.findComponent({ name: 'VTextField' }).vm.$emit('update:modelValue', null)
    await nextTick()

    expect(wrapper.emitted('update:modelValue')).toEqual([[empty]])
  })

  it('cannot be typed in, and passes field props such as a label through', () => {
    const wrapper = mountInput({ label: 'Dates' } as Partial<
      InstanceType<typeof GsDateInput>['$props']
    >)

    expect(wrapper.find('input').attributes('readonly')).toBeDefined()
    expect(wrapper.find('label').text()).toBe('Dates')
  })

  describe('in its menu', () => {
    afterEach(() => {
      vi.unstubAllGlobals()
      document.body.innerHTML = ''
    })

    // Vuetify's menu turns Enter into a move to the next button unless the calendar keeps it.
    it('lets Enter press the focused day', async () => {
      // jsdom has neither visualViewport nor ResizeObserver; the real menu reads both.
      vi.stubGlobal('visualViewport', new EventTarget())
      vi.stubGlobal(
        'ResizeObserver',
        class {
          observe = vi.fn()
          unobserve = vi.fn()
          disconnect = vi.fn()
        },
      )
      const wrapper = mount(GsDateInput, {
        attachTo: document.body,
        props: { modelValue: march },
        global: { plugins: [vuetify] },
      })
      await wrapper.find('.v-field').trigger('click')
      await flushPromises()

      const day = document.querySelector<HTMLElement>('[data-v-date="2026-03-12"] .v-btn')
      const enter = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })
      day?.dispatchEvent(enter)

      expect(day).not.toBeNull()
      expect(enter.defaultPrevented).toBe(false)
      wrapper.unmount()
    })
  })
})
