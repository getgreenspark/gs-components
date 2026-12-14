// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { computed } from 'vue'
import vuetify from '@/plugins/vuetify'

import GsOverflowMenu, { type OverflowMenuItem } from '../GsOverflowMenu.vue'
import GsSideSheet from '../GsSideSheet.vue'

vi.mock('@tolgee/vue', () => {
  const strings: Record<string, string> = { copied: 'Copied', copy_failed: 'Copy failed' }
  return { useTranslate: () => ({ t: computed(() => (key: string) => strings[key] ?? key) }) }
})

// jsdom has neither; Vuetify's overlay positioning reads them when the menu opens.
vi.stubGlobal('visualViewport', new EventTarget())
vi.stubGlobal(
  'ResizeObserver',
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
)

const items: OverflowMenuItem[] = [
  { key: 'copy_id', label: 'Copy integration ID', description: 'int_a3f9', copyText: 'int_a3f9' },
  { key: 'rename', label: 'Rename', icon: 'mdi-pencil-outline' },
  { key: 'delete', label: 'Delete integration', danger: true },
]

const mounted: VueWrapper[] = []
const writeText = vi.fn()

// The menu is a Vuetify overlay, which renders into a container in the body.
const settle = async () => {
  await flushPromises()
  await new Promise((resolve) => setTimeout(resolve, 30))
}
const menu = () => document.body.querySelector<HTMLElement>('[role="menu"]')
const menuItems = () =>
  Array.from(document.body.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'))
const item = (key: string) =>
  document.body.querySelector<HTMLButtonElement>(`[role="menuitem"][data-key="${key}"]`)!

function mountMenu(props: Record<string, unknown> = {}) {
  const wrapper = mount(GsOverflowMenu, {
    props: { items, label: 'More actions for Fern & Field', ...props },
    attrs: { 'data-testid': 'detail-menu' },
    attachTo: document.body,
    global: { plugins: [vuetify], stubs: { transition: false } },
  })
  mounted.push(wrapper)
  return wrapper
}

function clickOutside() {
  for (const type of ['mousedown', 'click'])
    document.body.dispatchEvent(new MouseEvent(type, { bubbles: true }))
}

async function open(wrapper: VueWrapper) {
  await wrapper.get('button').trigger('click')
  await settle()
}

describe('GsOverflowMenu', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
    writeText.mockReset().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
  })

  afterEach(() => {
    for (const wrapper of mounted.splice(0)) wrapper.unmount()
    vi.useRealTimers()
  })

  it('is a labelled menu button with vertical dots, taking the extra attributes', () => {
    const wrapper = mountMenu()
    const button = wrapper.get('button')

    expect(button.attributes('type')).toBe('button')
    expect(button.attributes('aria-label')).toBe('More actions for Fern & Field')
    expect(button.attributes('aria-haspopup')).toBe('menu')
    expect(button.attributes('aria-expanded')).toBe('false')
    expect(button.attributes('data-testid')).toBe('detail-menu')
    expect(button.classes()).toContain('gs-overflow-menu__button--plain')
    expect(button.find('.mdi-dots-vertical').exists()).toBe(true)
  })

  it('draws the outlined variant', () => {
    const wrapper = mountMenu({ variant: 'outlined' })

    expect(wrapper.get('button').classes()).toContain('gs-overflow-menu__button--outlined')
  })

  it('opens a named menu of items, with a line above the destructive one', async () => {
    const wrapper = mountMenu()
    await open(wrapper)

    expect(wrapper.get('button').attributes('aria-expanded')).toBe('true')
    expect(menu()?.getAttribute('aria-label')).toBe('More actions for Fern & Field')
    expect(menuItems().map((element) => element.dataset.key)).toEqual([
      'copy_id',
      'rename',
      'delete',
    ])
    expect(item('copy_id').textContent).toContain('int_a3f9')
    expect(item('delete').classList).toContain('gs-overflow-menu__item--danger')
    const separator = menu()!.querySelector('[role="separator"]')
    expect(separator?.nextElementSibling).toBe(item('delete'))
  })

  it('moves focus into the menu and through it with the arrow, Home and End keys', async () => {
    const wrapper = mountMenu()
    await open(wrapper)
    expect(document.activeElement).toBe(item('copy_id'))

    const press = (key: string) =>
      document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
    press('ArrowDown')
    expect(document.activeElement).toBe(item('rename'))
    press('End')
    expect(document.activeElement).toBe(item('delete'))
    press('ArrowDown')
    expect(document.activeElement).toBe(item('copy_id'))
    press('ArrowUp')
    expect(document.activeElement).toBe(item('delete'))
    press('Home')
    expect(document.activeElement).toBe(item('copy_id'))
  })

  it('emits select with the key, closes and returns focus to the button', async () => {
    const wrapper = mountMenu()
    await open(wrapper)
    const focus = vi.spyOn(wrapper.get('button').element, 'focus')

    item('rename').click()
    await settle()

    expect(wrapper.emitted('select')).toEqual([['rename']])
    expect(wrapper.get('button').attributes('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(wrapper.get('button').element)
    expect(focus).toHaveBeenCalledWith({ preventScroll: true })
  })

  it('returns focus to the button, without scrolling, when Escape closes the menu', async () => {
    const wrapper = mountMenu()
    await open(wrapper)
    const focus = vi.spyOn(wrapper.get('button').element, 'focus')

    item('copy_id').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await settle()

    expect(wrapper.get('button').attributes('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(wrapper.get('button').element)
    expect(focus).toHaveBeenCalledWith({ preventScroll: true })
  })

  it('returns focus to the button when Escape closes the menu after focus dropped to the page', async () => {
    const wrapper = mountMenu()
    await open(wrapper)
    const focus = vi.spyOn(wrapper.get('button').element, 'focus')

    ;(document.activeElement as HTMLElement | null)?.blur()
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await settle()

    expect(wrapper.get('button').attributes('aria-expanded')).toBe('false')
    expect(focus).toHaveBeenCalledWith({ preventScroll: true })
  })

  it('returns focus to the button when a click outside closes the menu while an item has focus', async () => {
    const wrapper = mountMenu()
    await open(wrapper)
    const focus = vi.spyOn(wrapper.get('button').element, 'focus')

    clickOutside()
    await settle()

    expect(wrapper.get('button').attributes('aria-expanded')).toBe('false')
    expect(focus).toHaveBeenCalledWith({ preventScroll: true })
  })

  it('leaves focus alone when the click outside has already taken it out of the menu', async () => {
    const wrapper = mountMenu()
    await open(wrapper)
    const focus = vi.spyOn(wrapper.get('button').element, 'focus')

    // A click on blank space moves focus to the body before the menu closes.
    item('copy_id').blur()
    clickOutside()
    await settle()

    expect(wrapper.get('button').attributes('aria-expanded')).toBe('false')
    expect(focus).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(document.body)
  })

  it('copies a copy item, confirms in place and stays open', async () => {
    const wrapper = mountMenu()
    await open(wrapper)

    item('copy_id').click()
    await settle()

    expect(writeText).toHaveBeenCalledWith('int_a3f9')
    expect(wrapper.emitted('copied')).toEqual([['copy_id']])
    expect(wrapper.emitted('select')).toBeUndefined()
    expect(item('copy_id').textContent).toContain('Copied')
    expect(item('copy_id').classList).toContain('gs-overflow-menu__item--copied')
    expect(wrapper.get('button').attributes('aria-expanded')).toBe('true')
    // Announced once, by the status region: the focused item's name does not change.
    expect(document.body.querySelector('[role="status"]')?.textContent).toBe('Copied')
    expect(item('copy_id').getAttribute('aria-label')).toBe('Copy integration ID int_a3f9')
  })

  it('puts the label back after the confirmation', async () => {
    const wrapper = mountMenu()
    await open(wrapper)
    vi.useFakeTimers()

    item('copy_id').click()
    await flushPromises()
    expect(item('copy_id').textContent).toContain('Copied')

    vi.advanceTimersByTime(2000)
    await flushPromises()
    expect(item('copy_id').textContent).toContain('Copy integration ID')
  })

  it('reports a failed copy', async () => {
    writeText.mockRejectedValue(new Error('denied'))
    const wrapper = mountMenu()
    await open(wrapper)

    item('copy_id').click()
    await settle()

    expect(wrapper.emitted('copied')).toBeUndefined()
    expect(wrapper.emitted('copy-error')?.[0]?.[0]).toBe('copy_id')
    expect(item('copy_id').textContent).toContain('Copy failed')
    expect(document.body.querySelector('[role="status"]')?.textContent).toBe('Copy failed')
    expect(item('copy_id').getAttribute('aria-label')).toBe('Copy integration ID int_a3f9')
  })

  it('acts on the focused item on Enter, as a click does', async () => {
    const wrapper = mountMenu()
    await open(wrapper)
    const enter = (element: HTMLElement) => {
      element.focus()
      element.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }),
      )
    }

    enter(item('copy_id'))
    await settle()
    expect(writeText).toHaveBeenCalledWith('int_a3f9')
    expect(wrapper.emitted('copied')).toEqual([['copy_id']])
    expect(wrapper.get('button').attributes('aria-expanded')).toBe('true')

    enter(item('rename'))
    await settle()
    expect(wrapper.emitted('select')).toEqual([['rename']])
    expect(wrapper.get('button').attributes('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(wrapper.get('button').element)
  })

  it('keeps a click listener given to it alongside its own, so the menu still opens', async () => {
    const onClick = vi.fn((event: MouseEvent) => event.stopPropagation())
    const wrapper = mountMenu({ onClick })
    await open(wrapper)

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(wrapper.get('button').attributes('aria-expanded')).toBe('true')
    expect(menu()).not.toBeNull()
  })

  it('moves focus into the menu when it opens inside a side sheet, past the sheet focus trap', async () => {
    const wrapper = mount(
      {
        components: { GsOverflowMenu, GsSideSheet },
        setup: () => ({ items }),
        template: `<gs-side-sheet :model-value="true" title="Fern & Field">
          <gs-overflow-menu class="in-sheet" :items="items" label="More actions" />
        </gs-side-sheet>`,
      },
      { attachTo: document.body, global: { plugins: [vuetify], stubs: { transition: false } } },
    )
    mounted.push(wrapper)
    await settle()
    const button = document.body.querySelector<HTMLButtonElement>('.in-sheet')!
    button.focus()

    button.click()
    await settle()

    expect(document.activeElement).toBe(item('copy_id'))
  })

  it('does not let an earlier copy clear the announcement of a later one', async () => {
    const twoCopies: OverflowMenuItem[] = [
      { key: 'copy_id', label: 'Copy integration ID', copyText: 'int_a3f9' },
      { key: 'copy_url', label: 'Copy webhook URL', copyText: 'https://example.com/hook' },
    ]
    const wrapper = mountMenu({ items: twoCopies })
    await open(wrapper)
    vi.useFakeTimers()
    const status = () => document.body.querySelector('[role="status"]')?.textContent

    item('copy_id').click()
    await flushPromises()
    vi.advanceTimersByTime(1500)
    writeText.mockRejectedValue(new Error('denied'))
    item('copy_url').click()
    await flushPromises()
    expect(status()).toBe('Copy failed')

    // The first copy's two seconds are up: its item resets, the newer announcement stays.
    vi.advanceTimersByTime(600)
    await flushPromises()
    expect(item('copy_id').textContent).toContain('Copy integration ID')
    expect(item('copy_url').textContent).toContain('Copy failed')
    expect(status()).toBe('Copy failed')

    vi.advanceTimersByTime(1400)
    await flushPromises()
    expect(status()).toBe('')
  })
})
