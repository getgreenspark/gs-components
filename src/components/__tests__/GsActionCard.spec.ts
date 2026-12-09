// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import GsActionCard from '../GsActionCard.vue'

function mountCard(props: Record<string, unknown> = {}) {
  return mount(GsActionCard, {
    props: { padding: '0', ariaLabel: 'Open Fern & Field', ...props },
    slots: { default: '<span>Fern & Field</span>' },
  })
}

describe('GsActionCard', () => {
  it('is a focusable, named button', () => {
    const wrapper = mountCard()

    expect(wrapper.attributes('role')).toBe('button')
    expect(wrapper.attributes('tabindex')).toBe('0')
    expect(wrapper.attributes('aria-label')).toBe('Open Fern & Field')
  })

  it('emits click on a click, on Enter and on Space', async () => {
    const wrapper = mountCard()

    await wrapper.trigger('click')
    await wrapper.trigger('keydown', { key: 'Enter' })
    await wrapper.trigger('keydown', { key: ' ' })
    expect(wrapper.emitted('click')).toHaveLength(2)
    await wrapper.trigger('keyup', { key: ' ' })
    expect(wrapper.emitted('click')).toHaveLength(3)
  })

  it('ignores keys pressed on a control inside the card', async () => {
    const wrapper = mount(GsActionCard, {
      props: { padding: '0' },
      slots: { default: '<input class="inner" />' },
    })

    await wrapper.get('.inner').trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('click')).toBeUndefined()
  })

  it('is out of the tab order and emits nothing when disabled', async () => {
    const wrapper = mountCard({ disabled: true })

    expect(wrapper.attributes('tabindex')).toBe('-1')
    expect(wrapper.attributes('aria-disabled')).toBe('true')
    await wrapper.trigger('click')
    await wrapper.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('click')).toBeUndefined()
  })

  it('keeps the outlined look by default and draws the tile variant and danger tone', () => {
    expect(mountCard().classes()).toContain('gs-action-card--outlined')

    const tile = mountCard({ variant: 'tile', tone: 'danger', selected: true })
    expect(tile.classes()).toEqual(
      expect.arrayContaining([
        'gs-action-card--tile',
        'gs-action-card--danger',
        'gs-action-card--selected',
      ]),
    )
  })
})
