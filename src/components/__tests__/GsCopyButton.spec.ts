// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { computed } from 'vue'
import { createVuetify } from 'vuetify'

import GsCopyButton from '../GsCopyButton.vue'

vi.mock('@/helpers/translate', () => {
  const strings: Record<string, string> = {
    copy: 'Copy',
    copied: 'Copied',
    copy_failed: 'Copy failed',
  }
  return {
    useLibraryTranslate: () => ({ t: computed(() => (key: string) => strings[key] ?? key) }),
  }
})

const writeText = vi.fn()

const label = (wrapper: ReturnType<typeof mountButton>) =>
  wrapper.get('.gs-copy-button__label-text--current').text()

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

    expect(label(wrapper)).toBe('Copy code')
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
    // The live region reports the result; the button's name stays fixed so it is not read twice.
    expect(wrapper.get('button').attributes('aria-label')).toBe('Copy')
  })

  it('switches a labelled button to Copied and back after two seconds', async () => {
    const wrapper = mountButton({ label: 'Copy code' })

    await wrapper.get('button').trigger('click')
    await flushPromises()
    expect(label(wrapper)).toBe('Copied')
    expect(wrapper.get('.gs-copy-button__icon').classes()).toContain('mdi-check')

    vi.advanceTimersByTime(1999)
    await flushPromises()
    expect(label(wrapper)).toBe('Copied')

    vi.advanceTimersByTime(1)
    await flushPromises()
    expect(label(wrapper)).toBe('Copy code')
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

    expect(label(wrapper)).toBe('Copied')
  })

  it('emits error and never copied when the clipboard rejects', async () => {
    const reason = new Error('denied')
    writeText.mockRejectedValue(reason)
    const wrapper = mountButton()

    await wrapper.get('button').trigger('click')
    await flushPromises()

    expect(wrapper.emitted('error')).toEqual([[reason]])
    expect(wrapper.emitted('copied')).toBeUndefined()
    expect(wrapper.get('[role="status"]').text()).toBe('Copy failed')
    expect(wrapper.get('.gs-copy-button__icon').classes()).toContain('mdi-alert-circle-outline')

    vi.advanceTimersByTime(2000)
    await flushPromises()
    expect(wrapper.get('[role="status"]').text()).toBe('')
  })

  it('shows Copy failed on a labelled button without changing its text cell', async () => {
    writeText.mockRejectedValue(new Error('denied'))
    const wrapper = mountButton({ label: 'Copy code' })

    await wrapper.get('button').trigger('click')
    await flushPromises()

    expect(label(wrapper)).toBe('Copy failed')
    // Every state's text stays in the DOM, so the button keeps the widest one's width.
    expect(wrapper.findAll('.gs-copy-button__label-text').map((node) => node.text())).toEqual([
      'Copy code',
      'Copied',
      'Copy failed',
    ])
  })

  it('treats an empty label as none, so the button keeps an accessible name', () => {
    const wrapper = mountButton({ label: '' })

    expect(wrapper.get('button').attributes('aria-label')).toBe('Copy')
    expect(wrapper.find('.gs-copy-button__label').exists()).toBe(false)
  })

  it('does nothing when it unmounts while the copy is still pending', async () => {
    let finish: () => void = () => {}
    writeText.mockReturnValue(new Promise<void>((resolve) => (finish = resolve)))
    const wrapper = mountButton()

    await wrapper.get('button').trigger('click')
    wrapper.unmount()
    finish()
    await flushPromises()

    expect(wrapper.emitted('copied')).toBeUndefined()
    expect(vi.getTimerCount()).toBe(0)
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
