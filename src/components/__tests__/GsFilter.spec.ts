// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import GsFilter, { type GsFilterCategory } from '../GsFilter.vue'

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
