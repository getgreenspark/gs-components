// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import GsEmptyState from '../GsEmptyState.vue'

function mountState(props: Record<string, unknown> = {}, slots: Record<string, string> = {}) {
  return mount(GsEmptyState, { props: { title: 'No automations yet', ...props }, slots })
}

describe('GsEmptyState', () => {
  it('renders the title as an h3 by default', () => {
    const wrapper = mountState()

    expect(wrapper.get('h3').text()).toBe('No automations yet')
  })

  it('renders the title in the requested tag', () => {
    const wrapper = mountState({ titleTag: 'h2' })

    expect(wrapper.find('h3').exists()).toBe(false)
    expect(wrapper.get('h2').text()).toBe('No automations yet')
  })

  it('renders the text only when given', async () => {
    const wrapper = mountState()
    expect(wrapper.find('p').exists()).toBe(false)

    await wrapper.setProps({ text: 'Create one to get started.' })
    expect(wrapper.get('p').text()).toBe('Create one to get started.')
  })

  it('renders the illustration above the title', () => {
    const wrapper = mountState({}, { illustration: '<svg class="art" />' })
    const html = wrapper.html()

    expect(wrapper.find('.gs-empty-state__illustration .art').exists()).toBe(true)
    expect(html.indexOf('gs-empty-state__illustration')).toBeLessThan(html.indexOf('<h3'))
  })

  it('renders the actions after the title and text', () => {
    const wrapper = mountState(
      { text: 'Create one.' },
      { actions: '<button class="primary">Create</button><a href="#">Learn more</a>' },
    )
    const actions = wrapper.get('.gs-empty-state__actions')
    const html = wrapper.html()

    expect(actions.findAll('button, a')).toHaveLength(2)
    expect(html.indexOf('<p')).toBeLessThan(html.indexOf('gs-empty-state__actions'))
  })

  it('leaves out the illustration and actions wrappers when their slots render nothing visible', () => {
    const wrapper = mountState(
      {},
      { illustration: '<img v-if="false" />', actions: '<button v-if="false">Add</button>  ' },
    )

    expect(wrapper.find('.gs-empty-state__illustration').exists()).toBe(false)
    expect(wrapper.find('.gs-empty-state__actions').exists()).toBe(false)
  })

  it('leaves out the illustration and actions wrappers without slots', () => {
    const wrapper = mountState()

    expect(wrapper.find('.gs-empty-state__illustration').exists()).toBe(false)
    expect(wrapper.find('.gs-empty-state__actions').exists()).toBe(false)
  })
})
