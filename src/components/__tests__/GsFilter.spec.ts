// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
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
})
