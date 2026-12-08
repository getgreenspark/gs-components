// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'

import GsFilter, { type GsFilterCategory } from '../GsFilter.vue'
import vuetify from '@/plugins/vuetify'

const categories: GsFilterCategory[] = [
  { title: 'All', value: 'all' },
  { title: 'Trees', value: 'trees', activeColor: 'rgb(1, 2, 3)' },
  { title: 'Plastic', value: 'plastic', disabled: true },
]

function mountFilter(props: Partial<InstanceType<typeof GsFilter>['$props']> = {}) {
  return mount(GsFilter, { props: { modelValue: 'all', categories, ...props } })
}

describe('GsFilter', () => {
  it('emits the value of a newly selected option', async () => {
    const wrapper = mountFilter()

    await wrapper.findAll('button')[1].trigger('click')

    expect(wrapper.emitted('update:modelValue')).toEqual([['trees']])
  })

  it('does not emit for the active option', async () => {
    const wrapper = mountFilter()

    await wrapper.findAll('button')[0].trigger('click')

    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('disables a disabled option and does not emit for it', async () => {
    const wrapper = mountFilter()
    const disabled = wrapper.findAll('button')[2]

    await disabled.trigger('click')

    expect(disabled.attributes('disabled')).toBeDefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('marks only the selected option as pressed', () => {
    const wrapper = mountFilter({ modelValue: 'trees' })

    expect(wrapper.findAll('button').map((button) => button.attributes('aria-pressed'))).toEqual([
      'false',
      'true',
      'false',
    ])
  })

  it('marks no option as pressed without a value', () => {
    const wrapper = mountFilter({ modelValue: undefined })

    expect(wrapper.findAll('[aria-pressed="true"]')).toHaveLength(0)
  })

  it('sets the active colour of an option', () => {
    const wrapper = mountFilter({ modelValue: 'trees' })
    const trees = wrapper.findAll('button')[1].element as HTMLElement

    expect(trees.style.getPropertyValue('--gs-filter-active-bg')).toBe('rgb(1, 2, 3)')
  })

  it.each(['dark', 'light'] as const)('applies the %s variant', (variant) => {
    const wrapper = mountFilter({ variant })

    expect(wrapper.classes()).toContain(`gs-filter--${variant}`)
  })

  it('renders the icon slot with the option and its state', () => {
    const wrapper = mount(GsFilter, {
      props: { modelValue: 'trees', categories },
      slots: {
        icon: `<template #icon="{ category, active }"><i :data-icon="category.value" :data-active="active" /></template>`,
      },
    })

    expect(wrapper.findAll('i').map((icon) => icon.attributes())).toEqual([
      { 'data-icon': 'all', 'data-active': 'false' },
      { 'data-icon': 'trees', 'data-active': 'true' },
      { 'data-icon': 'plastic', 'data-active': 'false' },
    ])
  })

  describe('when the options overflow the bar', () => {
    function setBox(el: Element, box: Record<string, unknown>) {
      for (const [key, value] of Object.entries(box)) {
        Object.defineProperty(el, key, { configurable: true, value, writable: true })
      }
    }

    it('fades only the edge that hides more options', async () => {
      const wrapper = mountFilter()
      const bar = wrapper.element
      setBox(bar, { clientWidth: 100, scrollWidth: 300, scrollLeft: 0 })

      await wrapper.trigger('scroll')
      expect(wrapper.classes()).toContain('gs-filter--fade-end')
      expect(wrapper.classes()).not.toContain('gs-filter--fade-start')

      setBox(bar, { scrollLeft: 200 })
      await wrapper.trigger('scroll')
      expect(wrapper.classes()).toContain('gs-filter--fade-start')
      expect(wrapper.classes()).not.toContain('gs-filter--fade-end')
    })

    it('does not fade a bar whose options all fit', async () => {
      const wrapper = mountFilter()
      setBox(wrapper.element, { clientWidth: 300, scrollWidth: 300, scrollLeft: 0 })

      await wrapper.trigger('scroll')

      expect(wrapper.classes()).not.toContain('gs-filter--fade-start')
      expect(wrapper.classes()).not.toContain('gs-filter--fade-end')
    })

    it('scrolls a newly selected option fully into view, with a peek at the next one', async () => {
      const wrapper = mountFilter()
      const scrollTo = vi.fn()
      setBox(wrapper.element, { clientWidth: 100, scrollWidth: 300, scrollLeft: 0, scrollTo })
      setBox(wrapper.findAll('button')[1].element, { offsetLeft: 90, offsetWidth: 60 })

      await wrapper.setProps({ modelValue: 'trees' })
      await new Promise((resolve) => setTimeout(resolve))

      expect(scrollTo).toHaveBeenCalledWith({ left: 90 + 60 + 48 - 100, behavior: 'smooth' })
    })
  })

  it('shows a placeholder per option while loading, and no options to pick', async () => {
    const wrapper = mountFilter({ loading: true })

    expect(wrapper.attributes('aria-busy')).toBe('true')
    expect(wrapper.findAll('button')).toHaveLength(0)
    expect(wrapper.findAll('.gs-filter__option--placeholder')).toHaveLength(categories.length)

    await wrapper.setProps({ loading: false })

    expect(wrapper.attributes('aria-busy')).toBeUndefined()
    expect(wrapper.findAll('button')).toHaveLength(categories.length)
  })

  it('holds the place with three placeholders before the options are known', () => {
    const wrapper = mountFilter({ loading: true, categories: [] })

    expect(wrapper.findAll('.gs-filter__option--placeholder')).toHaveLength(3)
  })
})

describe('GsFilter with a date option', () => {
  const periods: GsFilterCategory[] = [
    { title: 'All time', value: 'all' },
    { title: 'Custom', value: 'custom', date: 'range' },
    { title: 'On', value: 'on', date: 'single' },
  ]
  // The calendar opens in an overlay that jsdom cannot place; render its content in line instead.
  const VMenu = { props: ['modelValue'], template: '<div v-if="modelValue"><slot /></div>' }
  const march = new Date('2026-03-01')
  const june = new Date('2026-06-30')

  function mountDates(props: Partial<InstanceType<typeof GsFilter>['$props']> = {}) {
    return mount(GsFilter, {
      props: { modelValue: 'all', categories: periods, ...props },
      global: { plugins: [vuetify], stubs: { VMenu } },
    })
  }
  const calendar = (wrapper: ReturnType<typeof mountDates>) =>
    wrapper.findComponent({ name: 'GsCalendar' })

  it('opens a calendar and selects the option only once both ends of the range are picked', async () => {
    const wrapper = mountDates()

    await wrapper.findAll('button')[1].trigger('click')
    expect(calendar(wrapper).exists()).toBe(true)

    calendar(wrapper).vm.$emit('update:modelValue', [march])
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(calendar(wrapper).exists()).toBe(true)

    calendar(wrapper).vm.$emit('update:modelValue', [march, june])
    await nextTick()
    expect(wrapper.emitted('update:date')).toEqual([[[march, june]]])
    expect(wrapper.emitted('update:modelValue')).toEqual([['custom']])
    expect(calendar(wrapper).exists()).toBe(false)
  })

  it('selects a single date option with one date', async () => {
    const wrapper = mountDates()

    await wrapper.findAll('button')[2].trigger('click')
    calendar(wrapper).vm.$emit('update:modelValue', march)
    await nextTick()

    expect(wrapper.emitted('update:date')).toEqual([[march]])
    expect(wrapper.emitted('update:modelValue')).toEqual([['on']])
  })

  it('reopens the selected date option on its dates and only changes the dates', async () => {
    const wrapper = mountDates({ modelValue: 'custom', date: [march, june] })

    await wrapper.findAll('button')[1].trigger('click')
    expect(calendar(wrapper).props('modelValue')).toEqual([march, june])

    calendar(wrapper).vm.$emit('update:modelValue', [june, june])
    await nextTick()

    expect(wrapper.emitted('update:date')).toEqual([[[june, june]]])
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('passes the bounds to the calendar and marks the option as opening one', async () => {
    const allowedDates = (date: unknown) => new Date(date as Date) <= june
    const wrapper = mountDates({ allowedDates, minDate: march, maxDate: june })
    const option = wrapper.findAll('button')[1]

    expect(option.attributes('aria-haspopup')).toBe('dialog')
    await option.trigger('click')

    expect(option.attributes('aria-expanded')).toBe('true')
    expect(calendar(wrapper).props()).toMatchObject({ allowedDates, min: march, max: june })
  })

  describe('focus when the calendar closes', () => {
    const mountAttached = () =>
      mount(GsFilter, {
        props: { modelValue: 'all', categories: periods },
        global: { plugins: [vuetify], stubs: { VMenu } },
        attachTo: document.body,
      })

    it('returns to the date option after Escape from inside the calendar', async () => {
      const wrapper = mountAttached()
      const option = wrapper.findAll('button')[1]
      await option.trigger('click')
      ;(wrapper.find('[data-testid="gs-calendar-month"]').element as HTMLElement).focus()

      wrapper.findComponent(VMenu).vm.$emit('update:modelValue', false)
      await nextTick()

      expect(document.activeElement).toBe(option.element)
      wrapper.unmount()
    })

    it('returns to the date option once its dates are picked', async () => {
      const wrapper = mountAttached()
      const option = wrapper.findAll('button')[2]
      await option.trigger('click')
      ;(wrapper.find('[data-testid="gs-calendar-next"]').element as HTMLElement).focus()

      calendar(wrapper).vm.$emit('update:modelValue', march)
      await nextTick()

      expect(document.activeElement).toBe(option.element)
      wrapper.unmount()
    })

    it('leaves focus where a click outside the calendar put it', async () => {
      const wrapper = mountAttached()
      await wrapper.findAll('button')[1].trigger('click')
      const elsewhere = wrapper.findAll('button')[0].element as HTMLElement
      elsewhere.focus()

      wrapper.findComponent(VMenu).vm.$emit('update:modelValue', false)
      await nextTick()

      expect(document.activeElement).toBe(elsewhere)
      wrapper.unmount()
    })
  })

  it('icon-only shows no titles and names each option by its title', () => {
    const wrapper = mountFilter({ iconOnly: true })
    const first = wrapper.findAll('button')[0]

    expect(wrapper.find('.gs-filter__title').exists()).toBe(false)
    expect(first.attributes('aria-label')).toBe('All')
    expect(first.attributes('title')).toBe('All')
  })
})
