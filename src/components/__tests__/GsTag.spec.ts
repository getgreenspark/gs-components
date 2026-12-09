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

  it('draws soft-red on the soft red token with red text', () => {
    const wrapper = mountTag({ backgroundColor: 'soft-red', pill: true })

    expect(wrapper.classes()).toContain('gs-tag--pill')
    expect(wrapper.attributes('style')).toContain('background-color: var(--ui-red-soft)')
    expect(wrapper.get('.gs-tag__label').attributes('style')).toContain('color: rgb(179, 38, 30)')
  })

  it('colours the icon of a soft-red tag red', () => {
    const wrapper = mountTag({ backgroundColor: 'soft-red', icon: 'mdi-alert-circle-outline' })

    expect(wrapper.get('.gs-tag__icon').attributes('style')).toContain('color: rgb(179, 38, 30)')
  })

  it('draws status-green as green text on soft green, bold in a pill', () => {
    const wrapper = mountTag({
      label: 'Active',
      backgroundColor: 'status-green',
      pill: true,
      bold: true,
    })

    expect(wrapper.classes()).toContain('gs-tag--pill')
    expect(wrapper.attributes('style')).toContain('background-color: rgb(227, 241, 234)')
    const label = wrapper.get('.gs-tag__label').attributes('style')
    expect(label).toContain('color: rgb(44, 110, 79)')
    expect(label).toContain('font-weight: bold')
  })

  it('draws status-grey as dark grey text on light grey', () => {
    const wrapper = mountTag({ label: 'Paused', backgroundColor: 'status-grey' })

    expect(wrapper.attributes('style')).toContain('background-color: var(--gray-light-ED)')
    expect(wrapper.get('.gs-tag__label').attributes('style')).toContain('var(--grey-scale-100)')
  })

  it('keeps soft-green with black text for its existing users', () => {
    const wrapper = mountTag({ backgroundColor: 'soft-green' })

    expect(wrapper.attributes('style')).toContain('background-color: var(--ui-green-soft)')
    expect(wrapper.get('.gs-tag__label').attributes('style')).toContain('var(--ui-black)')
  })

  it('draws the small size', () => {
    const wrapper = mountTag({
      label: '1 connected',
      backgroundColor: 'status-green',
      size: 'small',
    })

    expect(wrapper.classes()).toContain('gs-tag--small')
    expect(mountTag().classes()).not.toContain('gs-tag--small')
  })
})
