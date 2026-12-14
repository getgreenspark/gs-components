// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { compileStyleAsync, parse } from '@vue/compiler-sfc'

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

  it('emits click on a click, on Enter and on Space, always with a mouse event', async () => {
    const wrapper = mountCard()

    await wrapper.trigger('click')
    await wrapper.trigger('keydown', { key: 'Enter' })
    await wrapper.trigger('keydown', { key: ' ' })
    expect(wrapper.emitted('click')).toHaveLength(2)
    await wrapper.trigger('keyup', { key: ' ' })
    expect(wrapper.emitted('click')).toHaveLength(3)
    for (const [event] of wrapper.emitted<[Event]>('click') ?? []) {
      expect(event).toBeInstanceOf(MouseEvent)
    }
  })

  it('ignores a Space released on the card after it went down elsewhere', async () => {
    const wrapper = mountCard()

    // Space held on another control, then Tab to the card: only the key's release reaches the card.
    await wrapper.trigger('keyup', { key: ' ' })
    expect(wrapper.emitted('click')).toBeUndefined()

    // A Space that went down on the card and is released after focus left and came back does not count.
    await wrapper.trigger('keydown', { key: ' ' })
    await wrapper.trigger('blur')
    await wrapper.trigger('keyup', { key: ' ' })
    expect(wrapper.emitted('click')).toBeUndefined()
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

  it('keeps the disabled border on a disabled danger tile', async () => {
    // Vitest does not load a component's styles, and jsdom does not match `:not(:hover)`, so the spec
    // checks the compiled rules: the red danger border must not apply to a disabled card.
    const path = resolve(__dirname, '../GsActionCard.vue')
    const { descriptor } = parse(readFileSync(path, 'utf8'))
    const { code, errors } = await compileStyleAsync({
      source: descriptor.styles[0]!.content,
      filename: path,
      id: 'gs-action-card',
      preprocessLang: 'scss',
    })
    expect(errors).toEqual([])
    const style = document.head.appendChild(document.createElement('style'))
    style.textContent = code
    const dangerRules = Array.from(style.sheet!.cssRules)
      .filter((rule): rule is CSSStyleRule => rule instanceof CSSStyleRule)
      .filter((rule) => rule.selectorText.includes('gs-action-card--danger'))

    expect(dangerRules.length).toBeGreaterThan(0)
    for (const rule of dangerRules) {
      expect(rule.selectorText).toContain(':not(.gs-action-card--disabled)')
    }
    style.remove()
  })
})
