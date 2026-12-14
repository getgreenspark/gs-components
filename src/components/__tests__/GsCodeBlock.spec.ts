// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { computed } from 'vue'
import { createVuetify } from 'vuetify'

import GsCodeBlock from '../GsCodeBlock.vue'

vi.mock('@/helpers/translate', () => {
  const strings: Record<string, string> = { copy: 'Copy', copied: 'Copied' }
  return {
    useLibraryTranslate: () => ({ t: computed(() => (key: string) => strings[key] ?? key) }),
  }
})

const writeText = vi.fn()

function mountBlock(props: Record<string, unknown> = {}) {
  return mount(GsCodeBlock, {
    props: { code: '<script src="x"></script>', ...props },
    global: { plugins: [createVuetify()] },
  })
}

describe('GsCodeBlock', () => {
  beforeEach(() => {
    writeText.mockReset().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
  })

  it('renders the code as text, not HTML', () => {
    const wrapper = mountBlock({ code: '<img src=x onerror=alert(1)>' })

    expect(wrapper.get('pre code').text()).toBe('<img src=x onerror=alert(1)>')
    expect(wrapper.find('pre img').exists()).toBe(false)
  })

  it('shows the title only when given', () => {
    expect(mountBlock().find('.gs-code-block__title').exists()).toBe(false)
    expect(mountBlock({ title: 'Script' }).get('.gs-code-block__title').text()).toBe('Script')
  })

  it('copies the code and re-emits copied', async () => {
    const wrapper = mountBlock()

    await wrapper.get('button').trigger('click')
    await flushPromises()

    expect(writeText).toHaveBeenCalledWith('<script src="x"></script>')
    expect(wrapper.emitted('copied')).toHaveLength(1)
  })

  it('re-emits error when copying fails', async () => {
    const reason = new Error('denied')
    writeText.mockRejectedValue(reason)
    const wrapper = mountBlock()

    await wrapper.get('button').trigger('click')
    await flushPromises()

    expect(wrapper.emitted('error')).toEqual([[reason]])
    expect(wrapper.emitted('copied')).toBeUndefined()
  })
})
