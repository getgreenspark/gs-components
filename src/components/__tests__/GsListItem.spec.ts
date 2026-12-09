// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import vuetify from '@/plugins/vuetify'

import GsListItem from '../GsListItem.vue'

function mountItem(props: Record<string, unknown> = {}, slots: Record<string, string> = {}) {
  return mount(GsListItem, {
    props: { title: 'Per order impact', ...props },
    slots,
    global: { plugins: [vuetify] },
  })
}

describe('GsListItem', () => {
  it('renders the title', () => {
    const wrapper = mountItem()

    expect(wrapper.get('.gs-list-item__title').text()).toBe('Per order impact')
  })

  it('draws the icon in a circle at the start, and nothing there without one', () => {
    expect(
      mountItem({ icon: 'mdi-cart-outline' })
        .find('.gs-list-item__icon .mdi-cart-outline')
        .exists(),
    ).toBe(true)
    expect(mountItem().find('.gs-list-item__leading').exists()).toBe(false)
  })

  it('lets the leading slot replace the icon', () => {
    const wrapper = mountItem(
      { icon: 'mdi-cart-outline' },
      { leading: '<img class="logo" alt="" />' },
    )

    expect(wrapper.find('.logo').exists()).toBe(true)
    expect(wrapper.find('.gs-list-item__icon').exists()).toBe(false)
  })

  it('puts the tag beside the title and the meta lines under it', () => {
    const wrapper = mountItem(
      {},
      {
        tag: '<span class="tag">Active</span>',
        default: '<span>All orders</span><span>From 9 Dec</span>',
      },
    )

    expect(wrapper.get('.gs-list-item__heading .tag').text()).toBe('Active')
    expect(wrapper.get('.gs-list-item__meta').text()).toBe('All ordersFrom 9 Dec')
  })

  it('lets the title slot replace the title text, e.g. with a button', () => {
    const wrapper = mountItem({}, { title: '<button type="button">Open</button>' })

    expect(wrapper.get('.gs-list-item__title button').text()).toBe('Open')
  })

  it('renders the trailing slot only when given', () => {
    expect(mountItem().find('.gs-list-item__trailing').exists()).toBe(false)
    expect(
      mountItem({}, { trailing: '<button>More</button>' }).get('.gs-list-item__trailing').text(),
    ).toBe('More')
    expect(mountItem().find('.gs-list-item__meta').exists()).toBe(false)
  })

  it('leaves out a slot wrapper whose slot renders only v-if="false" content', () => {
    const wrapper = mountItem(
      {},
      {
        leading: '<img v-if="false" alt="" />',
        default: '<span v-if="false">All orders</span>  ',
        trailing: '<button v-if="false">More</button>',
      },
    )

    expect(wrapper.find('.gs-list-item__leading').exists()).toBe(false)
    expect(wrapper.find('.gs-list-item__meta').exists()).toBe(false)
    expect(wrapper.find('.gs-list-item__trailing').exists()).toBe(false)
  })

  it('falls back to the icon when the leading slot renders nothing', () => {
    const wrapper = mountItem({ icon: 'mdi-cart-outline' }, { leading: '<img v-if="false" />' })

    expect(wrapper.find('.gs-list-item__icon .mdi-cart-outline').exists()).toBe(true)
  })

  it('marks an interactive row', () => {
    expect(mountItem({ interactive: true }).classes()).toContain('gs-list-item--interactive')
    expect(mountItem().classes()).not.toContain('gs-list-item--interactive')
  })
})
