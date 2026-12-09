// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import GsLayoutCard from '../GsLayoutCard.vue'

describe('GsLayoutCard', () => {
  it('puts the actions slot in the header, beside the title', () => {
    const wrapper = mount(GsLayoutCard, {
      props: { title: 'Your integrations' },
      slots: { actions: '<input class="search" />', default: '<p>Cards</p>' },
    })

    const header = wrapper.get('.gs-layout-card__header')
    expect(header.classes()).toContain('gs-layout-card__header--with-actions')
    expect(header.get('h2').text()).toBe('Your integrations')
    expect(header.find('.gs-layout-card__actions .search').exists()).toBe(true)
  })
})
