// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import GsTag from '../GsTag.vue'
import vuetify from '@/plugins/vuetify'

function mountTag(props: Record<string, unknown> = {}) {
  return mount(GsTag, {
    props: { label: 'Re-authenticate', ...props },
    global: { plugins: [vuetify] },
  })
}

describe('GsTag', () => {
  it('keeps the pastel green default', () => {
    const wrapper = mountTag()

    expect(wrapper.attributes('style')).toContain('--project-pastel-green')
    expect(wrapper.get('.gs-tag__label').attributes('style')).toContain('var(--ui-black)')
  })

  it('draws soft-red on the soft red token with dark red text', () => {
    const wrapper = mountTag({ backgroundColor: 'soft-red', pill: true })

    expect(wrapper.classes()).toContain('gs-tag--pill')
    expect(wrapper.attributes('style')).toContain('background-color: var(--ui-red-soft)')
    expect(wrapper.get('.gs-tag__label').attributes('style')).toContain('color: var(--ui-red-dark)')
  })

  it('colours the icon of a soft-red tag red', () => {
    const wrapper = mountTag({ backgroundColor: 'soft-red', icon: 'mdi-alert-circle-outline' })

    expect(wrapper.get('.gs-tag__icon').attributes('style')).toContain('color: var(--ui-red-dark)')
  })

  it.each([
    ['active', 'var(--ui-green-pale)', 'var(--ui-green-dark)'],
    ['error', 'var(--ui-red-soft)', 'var(--ui-red-dark)'],
    ['inactive', 'var(--gray-light-ED)', 'var(--grey-scale-100)'],
  ])('draws the %s status as a bold pill in its colours', (status, background, text) => {
    const wrapper = mountTag({ label: 'Status', status, icon: 'mdi-check' })

    expect(wrapper.classes()).toContain('gs-tag--pill')
    expect(wrapper.attributes('style')).toContain(`background-color: ${background}`)
    const label = wrapper.get('.gs-tag__label').attributes('style')
    expect(label).toContain(`color: ${text}`)
    expect(label).toContain('font-weight: bold')
    expect(wrapper.get('.gs-tag__icon').attributes('style')).toContain(`color: ${text}`)
  })

  it('takes the status colours over a background colour', () => {
    const wrapper = mountTag({ status: 'active', backgroundColor: 'black' })

    expect(wrapper.attributes('style')).toContain('background-color: var(--ui-green-pale)')
  })

  it('keeps soft-green with black text for its existing users', () => {
    const wrapper = mountTag({ backgroundColor: 'soft-green' })

    expect(wrapper.attributes('style')).toContain('background-color: var(--ui-green-soft)')
    expect(wrapper.get('.gs-tag__label').attributes('style')).toContain('var(--ui-black)')
  })

  it('draws the small size', () => {
    const wrapper = mountTag({
      label: '1 connected',
      status: 'active',
      size: 'small',
    })

    expect(wrapper.classes()).toContain('gs-tag--small')
    expect(mountTag().classes()).not.toContain('gs-tag--small')
  })
})
