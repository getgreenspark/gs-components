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
})
