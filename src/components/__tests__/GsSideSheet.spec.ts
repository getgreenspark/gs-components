// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { computed, nextTick } from 'vue'
import vuetify from '@/plugins/vuetify'

import GsSideSheet from '../GsSideSheet.vue'

vi.mock('@tolgee/vue', () => {
  const strings: Record<string, string> = { close: 'Close' }
  return { useTranslate: () => ({ t: computed(() => (key: string) => strings[key] ?? key) }) }
})

const mounted: VueWrapper[] = []

// The sheet teleports to the body, so every lookup goes through the document.
const dialog = () => document.body.querySelector<HTMLElement>('[role="dialog"]')
const scrim = () => document.body.querySelector<HTMLElement>('.gs-side-sheet__scrim')
const closeButton = () => document.body.querySelector<HTMLButtonElement>('.gs-side-sheet__close')

function mountSheet(
  props: Record<string, unknown> = {},
  slots: Record<string, string> = { default: '<p>Body</p>' },
) {
  const wrapper = mount(GsSideSheet, {
    props: { modelValue: true, title: 'Fern & Field', ...props },
    slots,
    attachTo: document.body,
    global: { plugins: [vuetify] },
  })
  mounted.push(wrapper)
  return wrapper
}

function press(key: string, options: KeyboardEventInit = {}) {
  const target = document.activeElement ?? document.body
  target.dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options }),
  )
}

describe('GsSideSheet', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
    document.body.removeAttribute('style')
  })

  afterEach(() => {
    mounted.splice(0).forEach((wrapper) => wrapper.unmount())
  })

  it('renders nothing while closed and a dialog in the body when open', async () => {
    const wrapper = mountSheet({ modelValue: false })
    expect(dialog()).toBeNull()
    expect(scrim()).toBeNull()

    await wrapper.setProps({ modelValue: true })
    expect(dialog()).not.toBeNull()
    expect(scrim()).not.toBeNull()
    expect(wrapper.element.contains(dialog())).toBe(false)

    await wrapper.setProps({ modelValue: false })
    expect(dialog()).toBeNull()
  })

  it('is a modal dialog named by its title', () => {
    mountSheet()
    const el = dialog()!
    const titleId = el.getAttribute('aria-labelledby')!

    expect(el.getAttribute('aria-modal')).toBe('true')
    expect(el.hasAttribute('aria-label')).toBe(false)
    expect(document.getElementById(titleId)?.textContent).toBe('Fern & Field')
    expect(document.getElementById(titleId)?.tagName).toBe('H2')
  })

  it('names the dialog with ariaLabel when it is set, or when a header slot replaces the title', () => {
    mountSheet({ title: undefined, ariaLabel: 'Integration' })
    expect(dialog()!.getAttribute('aria-label')).toBe('Integration')
    expect(dialog()!.hasAttribute('aria-labelledby')).toBe(false)

    mountSheet({}, { header: '<span>Eyebrow</span>' })
    const withHeader = document.body.querySelectorAll<HTMLElement>('[role="dialog"]')[1]!
    expect(withHeader.getAttribute('aria-label')).toBe('Fern & Field')
    expect(withHeader.hasAttribute('aria-labelledby')).toBe(false)
  })

  it('closes from the close button, with the translated or given label', async () => {
    const wrapper = mountSheet()
    expect(closeButton()!.getAttribute('aria-label')).toBe('Close')

    closeButton()!.click()
    await nextTick()

    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    expect(wrapper.emitted('close')).toHaveLength(1)

    await wrapper.setProps({ closeLabel: 'Schliessen' })
    expect(closeButton()!.getAttribute('aria-label')).toBe('Schliessen')
  })

  it('closes when the scrim is clicked', async () => {
    const wrapper = mountSheet()

    scrim()!.click()
    await nextTick()

    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    expect(wrapper.emitted('close')).toHaveLength(1)
  })

  it('closes on Escape, unless something inside already handled the key', async () => {
    const wrapper = mountSheet({}, { default: '<input class="field" />' })
    await nextTick()

    press('Escape')
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])

    // A control inside, such as an open menu, handles Escape first and stops it closing the sheet.
    const field = dialog()!.querySelector<HTMLElement>('.field')!
    field.addEventListener('keydown', (event) => event.preventDefault(), { once: true })
    field.focus()
    press('Escape')
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
  })

  it('renders the body, header and footer slots, and gives the header slot a close function', async () => {
    const wrapper = mountSheet(
      { title: undefined, ariaLabel: 'Integration' },
      {
        default: '<p class="body-slot">Body</p>',
        footer: '<button class="footer-slot">Save</button>',
      },
    )
    expect(dialog()!.querySelector('.body-slot')).not.toBeNull()
    expect(dialog()!.querySelector('.footer-slot')).not.toBeNull()
    expect(dialog()!.querySelector('h2')).toBeNull()

    await wrapper.unmount()
    mounted.length = 0

    const withHeader = mount(GsSideSheet, {
      props: { modelValue: true, ariaLabel: 'Integration' },
      slots: {
        header: `<template #header="{ close }"><button class="header-slot" @click="close">Eyebrow</button></template>`,
      },
      attachTo: document.body,
      global: { plugins: [vuetify] },
    })
    mounted.push(withHeader)
    expect(dialog()!.querySelector('h2')).toBeNull()

    dialog()!.querySelector<HTMLButtonElement>('.header-slot')!.click()
    expect(withHeader.emitted('close')).toHaveLength(1)
  })

  it('omits the footer when the slot is empty', () => {
    mountSheet()
    expect(dialog()!.querySelector('.gs-side-sheet__footer')).toBeNull()
  })

  it('applies a number width as pixels and a string as given', async () => {
    const wrapper = mountSheet()
    expect(dialog()!.style.getPropertyValue('--gs-side-sheet-width')).toBe('760px')

    await wrapper.setProps({ width: 520 })
    expect(dialog()!.style.getPropertyValue('--gs-side-sheet-width')).toBe('520px')

    await wrapper.setProps({ width: '40vw' })
    expect(dialog()!.style.getPropertyValue('--gs-side-sheet-width')).toBe('40vw')
  })

  it('passes extra attributes to the dialog', () => {
    mountSheet({ 'data-testid': 'sheet' })
    expect(dialog()!.getAttribute('data-testid')).toBe('sheet')
  })

  describe('focus', () => {
    it('moves into the sheet on open and returns to the opener on close', async () => {
      const opener = document.createElement('button')
      document.body.appendChild(opener)
      opener.focus()

      const wrapper = mountSheet({ modelValue: false })
      await wrapper.setProps({ modelValue: true })
      await nextTick()
      expect(document.activeElement).toBe(dialog())

      await wrapper.setProps({ modelValue: false })
      expect(document.activeElement).toBe(opener)
    })

    it('moves into the sheet when it is open from the start', async () => {
      mountSheet()
      await nextTick()
      expect(document.activeElement).toBe(dialog())
    })

    it('returns focus to the opener when it is unmounted while open', async () => {
      const opener = document.createElement('button')
      document.body.appendChild(opener)
      opener.focus()

      const wrapper = mountSheet()
      await nextTick()
      wrapper.unmount()
      mounted.length = 0

      expect(document.activeElement).toBe(opener)
    })

    it('keeps Tab and Shift+Tab inside the sheet', async () => {
      mountSheet({}, { default: '<input class="first" /><input class="last" />' })
      await nextTick()
      const first = dialog()!.querySelector<HTMLElement>('.gs-side-sheet__close')!
      const last = dialog()!.querySelector<HTMLElement>('.last')!

      last.focus()
      press('Tab')
      expect(document.activeElement).toBe(first)

      press('Tab', { shiftKey: true })
      expect(document.activeElement).toBe(last)

      dialog()!.focus()
      press('Tab', { shiftKey: true })
      expect(document.activeElement).toBe(last)
    })

    it('does not let a sheet without controls lose focus', async () => {
      mountSheet({ title: undefined, ariaLabel: 'Integration' })
      await nextTick()
      closeButton()!.remove()

      press('Tab')
      expect(document.activeElement).toBe(dialog())
    })
  })

  describe('scroll lock', () => {
    it('locks body scrolling while open and restores the previous value', async () => {
      document.body.style.overflow = 'auto'
      const wrapper = mountSheet({ modelValue: false })
      expect(document.body.style.overflow).toBe('auto')

      await wrapper.setProps({ modelValue: true })
      expect(document.body.style.overflow).toBe('hidden')

      await wrapper.setProps({ modelValue: false })
      expect(document.body.style.overflow).toBe('auto')
    })

    it('restores body scrolling when unmounted while open', () => {
      const wrapper = mountSheet()
      expect(document.body.style.overflow).toBe('hidden')

      wrapper.unmount()
      mounted.length = 0

      expect(document.body.style.overflow).toBe('')
    })
  })
})
