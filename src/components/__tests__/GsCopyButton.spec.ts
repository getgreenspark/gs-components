// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { computed } from 'vue'
import { createVuetify } from 'vuetify'

import GsCopyButton from '../GsCopyButton.vue'

vi.mock('@tolgee/vue', () => {
  const strings: Record<string, string> = { copy: 'Copy', copied: 'Copied' }
  return { useTranslate: () => ({ t: computed(() => (key: string) => strings[key] ?? key) }) }
})

const writeText = vi.fn()

function mountButton(props: Record<string, unknown> = {}) {
  return mount(GsCopyButton, {
    props: { text: 'hello', ...props },
    global: { plugins: [createVuetify()] },
  })
}

describe('GsCopyButton', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    writeText.mockReset().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('is an icon-only button with an aria-label when there is no label', () => {
    const wrapper = mountButton()
    const button = wrapper.get('button')

    expect(button.attributes('type')).toBe('button')
    expect(button.attributes('aria-label')).toBe('Copy')
    expect(wrapper.find('.gs-copy-button__label').exists()).toBe(false)
  })

  it('shows the label when one is given', () => {
    const wrapper = mountButton({ label: 'Copy code' })

    expect(wrapper.get('.gs-copy-button__label').text()).toBe('Copy code')
    expect(wrapper.get('button').attributes('aria-label')).toBeUndefined()
  })

  it('copies the text and emits copied', async () => {
    const wrapper = mountButton()

    await wrapper.get('button').trigger('click')
    await flushPromises()

    expect(writeText).toHaveBeenCalledWith('hello')
    expect(wrapper.emitted('copied')).toHaveLength(1)
    expect(wrapper.emitted('error')).toBeUndefined()
    expect(wrapper.get('[role="status"]').text()).toBe('Copied')
    expect(wrapper.get('button').attributes('aria-label')).toBe('Copied')
  })

  it('switches a labelled button to Copied and back after two seconds', async () => {
    const wrapper = mountButton({ label: 'Copy code' })

    await wrapper.get('button').trigger('click')
    await flushPromises()
    expect(wrapper.get('.gs-copy-button__label').text()).toBe('Copied')
    expect(wrapper.get('.gs-copy-button__icon').classes()).toContain('mdi-check')

    vi.advanceTimersByTime(1999)
    await flushPromises()
    expect(wrapper.get('.gs-copy-button__label').text()).toBe('Copied')

    vi.advanceTimersByTime(1)
    await flushPromises()
    expect(wrapper.get('.gs-copy-button__label').text()).toBe('Copy code')
    expect(wrapper.get('.gs-copy-button__icon').classes()).toContain('mdi-content-copy')
    expect(wrapper.get('[role="status"]').text()).toBe('')
  })

  it('restarts the reset timer on a second copy', async () => {
    const wrapper = mountButton({ label: 'Copy code' })

    await wrapper.get('button').trigger('click')
    await flushPromises()
    vi.advanceTimersByTime(1500)
    await wrapper.get('button').trigger('click')
    await flushPromises()
    vi.advanceTimersByTime(1500)
    await flushPromises()

    expect(wrapper.get('.gs-copy-button__label').text()).toBe('Copied')
  })

  it('emits error and never copied when the clipboard rejects', async () => {
    const reason = new Error('denied')
    writeText.mockRejectedValue(reason)
    const wrapper = mountButton()

    await wrapper.get('button').trigger('click')
    await flushPromises()

    expect(wrapper.emitted('error')).toEqual([[reason]])
    expect(wrapper.emitted('copied')).toBeUndefined()
    expect(wrapper.get('[role="status"]').text()).toBe('')
  })

  it('emits error without throwing when the clipboard API is missing', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true })
    const wrapper = mountButton()

    await wrapper.get('button').trigger('click')
    await flushPromises()

    expect(wrapper.emitted('error')).toHaveLength(1)
    expect(wrapper.emitted('copied')).toBeUndefined()
  })

  it('is disabled for empty text and when disabled', async () => {
    const empty = mountButton({ text: '' })
    const off = mountButton({ disabled: true })

    expect(empty.get('button').attributes('disabled')).toBeDefined()
    expect(off.get('button').attributes('disabled')).toBeDefined()

    await empty.get('button').trigger('click')
    expect(writeText).not.toHaveBeenCalled()
  })
})
