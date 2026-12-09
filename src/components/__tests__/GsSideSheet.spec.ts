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
// jsdom does not implement window.scrollTo.
const scrollTo = vi.fn()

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

// jsdom has no layout, so every element counts as rendered unless it, or an ancestor, is hidden.
function stubLayout() {
  vi.spyOn(HTMLElement.prototype, 'getClientRects').mockImplementation(function (
    this: HTMLElement,
  ) {
    const hidden = this.closest<HTMLElement>('[hidden], [style*="display: none"]')
    return (hidden ? [] : [{}]) as unknown as DOMRectList
  })
}

describe('GsSideSheet', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
    document.body.removeAttribute('style')
    document.documentElement.removeAttribute('style')
    document.documentElement.classList.remove('v-overlay-scroll-blocked')
    stubLayout()
    scrollTo.mockReset()
    window.scrollTo = scrollTo as unknown as typeof window.scrollTo
  })

  afterEach(() => {
    mounted.splice(0).forEach((wrapper) => wrapper.unmount())
    vi.restoreAllMocks()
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

  it('keeps its name in step when the header slot appears or goes away', async () => {
    const wrapper = mount(
      {
        components: { GsSideSheet },
        props: { withHeader: { type: Boolean, default: false } },
        template: `<GsSideSheet :model-value="true" title="Fern & Field">
          <template v-if="withHeader" #header><span>Eyebrow</span></template>
        </GsSideSheet>`,
      },
      { attachTo: document.body, global: { plugins: [vuetify] } },
    )
    mounted.push(wrapper)
    const titleId = dialog()!.getAttribute('aria-labelledby')!
    expect(document.getElementById(titleId)).not.toBeNull()

    await wrapper.setProps({ withHeader: true })
    expect(dialog()!.hasAttribute('aria-labelledby')).toBe(false)
    expect(dialog()!.getAttribute('aria-label')).toBe('Fern & Field')

    await wrapper.setProps({ withHeader: false })
    expect(document.getElementById(dialog()!.getAttribute('aria-labelledby')!)).not.toBeNull()
    expect(dialog()!.hasAttribute('aria-label')).toBe(false)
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

  it('leaves Escape to an open select or menu inside the sheet, and does not swallow it', async () => {
    const wrapper = mountSheet(
      {},
      {
        default:
          '<button class="activator" aria-haspopup="menu" aria-expanded="true">Menu</button>',
      },
    )
    await nextTick()
    const activator = dialog()!.querySelector<HTMLElement>('.activator')!
    const reachedWindow = vi.fn()
    window.addEventListener('keydown', reachedWindow)
    // Like Vuetify, the popup closes on Escape, and Vue re-renders before the sheet's own listener runs.
    activator.addEventListener('keydown', () => activator.setAttribute('aria-expanded', 'false'))
    activator.focus()

    press('Escape')
    expect(wrapper.emitted('close')).toBeUndefined()
    expect(reachedWindow).toHaveBeenCalledTimes(1)

    press('Escape')
    expect(wrapper.emitted('close')).toHaveLength(1)
    expect(reachedWindow).toHaveBeenCalledTimes(2)
    window.removeEventListener('keydown', reachedWindow)
  })

  it('leaves Escape to an open menu when focus stays on the panel, not on its activator', async () => {
    const wrapper = mountSheet(
      {},
      {
        default:
          '<button class="activator" aria-haspopup="menu" aria-expanded="true" tabindex="-1">Menu</button>',
      },
    )
    await nextTick()
    expect(document.activeElement).toBe(dialog())

    press('Escape')
    expect(wrapper.emitted('close')).toBeUndefined()

    dialog()!.querySelector<HTMLElement>('.activator')!.setAttribute('aria-expanded', 'false')
    press('Escape')
    expect(wrapper.emitted('close')).toHaveLength(1)
  })

  it('does not treat a disclosure that is not a popup as an open popup', async () => {
    const wrapper = mountSheet(
      {},
      { default: '<button class="panel" aria-expanded="true">Details</button>' },
    )
    await nextTick()
    dialog()!.querySelector<HTMLElement>('.panel')!.focus()

    press('Escape')

    expect(wrapper.emitted('close')).toHaveLength(1)
  })

  it('does not close on Escape while an IME is composing', async () => {
    const wrapper = mountSheet({}, { default: '<input class="field" />' })
    await nextTick()
    dialog()!.querySelector<HTMLElement>('.field')!.focus()

    press('Escape', { isComposing: true })
    press('Escape', { keyCode: 229 })
    expect(wrapper.emitted('close')).toBeUndefined()

    press('Escape')
    expect(wrapper.emitted('close')).toHaveLength(1)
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

  it('warns once in dev when opened while a Vuetify dialog is active', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const dialogEl = document.createElement('div')
    dialogEl.className = 'v-overlay v-overlay--active v-dialog'
    document.body.appendChild(dialogEl)

    mountSheet()
    mountSheet()

    expect(warn).toHaveBeenCalledTimes(1)
  })

  it('stacks sheets by open order, whatever their order in the page', async () => {
    const declaredFirst = mountSheet({ modelValue: false })
    const declaredSecond = mountSheet({ modelValue: false })
    // The sheet declared last opens first, the other opens from it.
    await declaredSecond.setProps({ modelValue: true })
    await declaredFirst.setProps({ modelValue: true })

    const [firstPanel, secondPanel] = Array.from(
      document.body.querySelectorAll<HTMLElement>('[role="dialog"]'),
    )
    const [firstScrim, secondScrim] = Array.from(
      document.body.querySelectorAll<HTMLElement>('.gs-side-sheet__scrim'),
    )
    const z = (el: HTMLElement | undefined) => Number(el!.style.zIndex)

    // The sheet opened second is `firstPanel`: its scrim and panel cover the other sheet's panel.
    expect(z(firstScrim)).toBeGreaterThan(z(secondPanel))
    expect(z(firstPanel)).toBeGreaterThan(z(firstScrim))
    expect(z(secondScrim)).toBeLessThan(z(secondPanel))
    // Vuetify overlays opened from a sheet render above every sheet.
    expect(z(firstPanel)).toBeLessThan(2000)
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

    it('wraps over tabbable controls only, skipping hidden, inert, disabled and tabindex -1 ones', async () => {
      mountSheet(
        {},
        {
          default: `
            <input class="first" />
            <input class="last" />
            <button class="skip-negative" tabindex="-1">x</button>
            <button class="skip-disabled" disabled>x</button>
            <div style="display: none"><button class="skip-hidden">x</button></div>
            <div inert><button class="skip-inert">x</button></div>`,
        },
      )
      await nextTick()
      const last = dialog()!.querySelector<HTMLElement>('.last')!
      const close = dialog()!.querySelector<HTMLElement>('.gs-side-sheet__close')!

      last.focus()
      press('Tab')
      expect(document.activeElement).toBe(close)

      press('Tab', { shiftKey: true })
      expect(document.activeElement).toBe(last)
    })

    it('skips a control hidden with visibility when wrapping', async () => {
      mountSheet(
        {},
        {
          default:
            '<input class="last" /><button class="skip-invisible" style="visibility: hidden">x</button>',
        },
      )
      await nextTick()
      const last = dialog()!.querySelector<HTMLElement>('.last')!
      const close = dialog()!.querySelector<HTMLElement>('.gs-side-sheet__close')!

      last.focus()
      press('Tab')
      expect(document.activeElement).toBe(close)

      press('Tab', { shiftKey: true })
      expect(document.activeElement).toBe(last)
    })

    it('wraps from a control that cannot be tabbed to, by its position in the sheet', async () => {
      mountSheet(
        {},
        {
          header: '<span class="before" tabindex="-1">Eyebrow</span>',
          default: '<input class="last" /><div class="after" tabindex="-1">Note</div>',
        },
      )
      await nextTick()
      const close = dialog()!.querySelector<HTMLElement>('.gs-side-sheet__close')!
      const last = dialog()!.querySelector<HTMLElement>('.last')!

      dialog()!.querySelector<HTMLElement>('.after')!.focus()
      press('Tab')
      expect(document.activeElement).toBe(close)

      dialog()!.querySelector<HTMLElement>('.before')!.focus()
      press('Tab', { shiftKey: true })
      expect(document.activeElement).toBe(last)
    })

    it('skips what the browser skips: disabled fieldsets and unchecked radios of a checked group', async () => {
      mountSheet(
        {},
        {
          default: `
            <input class="last" />
            <input type="radio" name="g" class="skip-radio" />
            <input type="radio" name="g" checked />
            <fieldset disabled><input class="skip-fieldset" /></fieldset>`,
        },
      )
      await nextTick()
      const radio = dialog()!.querySelector<HTMLElement>('input[type="radio"]:checked')!
      const close = dialog()!.querySelector<HTMLElement>('.gs-side-sheet__close')!

      radio.focus()
      press('Tab')
      expect(document.activeElement).toBe(close)
    })

    it('counts an iframe as a stop of the trap', async () => {
      mountSheet({}, { default: '<input class="first" /><iframe class="last"></iframe>' })
      await nextTick()
      const frame = dialog()!.querySelector<HTMLElement>('.last')!
      const close = dialog()!.querySelector<HTMLElement>('.gs-side-sheet__close')!

      frame.focus()
      press('Tab')
      expect(document.activeElement).toBe(close)
    })

    it('returns focus to the activator of a menu the sheet was opened from', async () => {
      const activator = document.createElement('button')
      activator.setAttribute('aria-haspopup', 'menu')
      activator.setAttribute('aria-expanded', 'true')
      activator.setAttribute('aria-controls', 'v-menu-1')
      const menu = document.createElement('div')
      menu.id = 'v-menu-1'
      menu.className = 'v-overlay v-menu'
      const item = document.createElement('button')
      menu.appendChild(item)
      document.body.append(activator, menu)
      item.focus()

      const wrapper = mountSheet({ modelValue: false })
      await wrapper.setProps({ modelValue: true })
      await nextTick()
      menu.remove()
      await wrapper.setProps({ modelValue: false })

      expect(document.activeElement).toBe(activator)
    })

    it('leaves Escape to a dialog opened after the sheet, such as one still entering', async () => {
      const wrapper = mountSheet({}, { default: '<button class="row">Open</button>' })
      await nextTick()
      const entering = document.createElement('div')
      entering.className = 'v-overlay v-overlay--active v-dialog'

      dialog()!.querySelector<HTMLElement>('.row')!.focus()
      document.body.appendChild(entering)
      press('Escape')
      expect(wrapper.emitted('close')).toBeUndefined()

      entering.remove()
      press('Escape')
      expect(wrapper.emitted('close')).toHaveLength(1)
    })

    it('brings focus back to the panel when it lands outside the sheet', async () => {
      mountSheet({}, { default: '<button class="row">Row</button>' })
      const outside = document.createElement('button')
      const overlay = document.createElement('div')
      overlay.className = 'v-overlay--active'
      const inOverlay = document.createElement('button')
      overlay.appendChild(inOverlay)
      document.body.append(outside, overlay)
      await nextTick()

      // A menu or dialog opened from the sheet keeps its own focus.
      inOverlay.focus()
      expect(document.activeElement).toBe(inOverlay)

      outside.focus()
      expect(document.activeElement).toBe(dialog())
    })

    it('keeps Escape and Tab working when the focused control was removed', async () => {
      const wrapper = mountSheet({}, { default: '<button class="row">Row</button>' })
      await nextTick()
      const close = dialog()!.querySelector<HTMLElement>('.gs-side-sheet__close')!

      dialog()!.querySelector<HTMLElement>('.row')!.focus()
      dialog()!.querySelector('.row')!.remove()
      expect(document.activeElement).toBe(document.body)

      press('Tab')
      expect(document.activeElement).toBe(close)

      document.body.focus()
      ;(document.activeElement as HTMLElement).blur()
      press('Escape')
      expect(wrapper.emitted('close')).toHaveLength(1)
    })

    it('leaves focus alone when the lower of two sheets closes under the open one', async () => {
      const button = document.createElement('button')
      document.body.appendChild(button)
      button.focus()
      const lower = mountSheet({ modelValue: false })
      await lower.setProps({ modelValue: true })
      const upper = mountSheet({ modelValue: false })
      await upper.setProps({ modelValue: true })
      await nextTick()
      const upperDialog = document.activeElement
      expect(upperDialog).toHaveProperty('tagName', 'ASIDE')

      await lower.setProps({ modelValue: false })
      expect(document.activeElement).toBe(upperDialog)
      expect(document.activeElement).not.toBe(button)
    })

    it('treats a radio group with nothing checked as one tab stop', async () => {
      mountSheet(
        {},
        {
          default: `<input type="radio" name="g" class="r1" /><input type="radio" name="g" />
            <input type="radio" name="g" />`,
        },
      )
      await nextTick()
      const close = dialog()!.querySelector<HTMLElement>('.gs-side-sheet__close')!

      dialog()!.querySelector<HTMLElement>('.r1')!.focus()
      press('Tab')
      expect(document.activeElement).toBe(close)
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
    const root = document.documentElement

    function stubPage({ scrollbar, scrollY = 0 }: { scrollbar: number; scrollY?: number }) {
      vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(1024)
      Object.defineProperty(root, 'clientWidth', { value: 1024 - scrollbar, configurable: true })
      vi.spyOn(window, 'scrollY', 'get').mockReturnValue(scrollY)
    }

    it('pins the root element in place at the scroll position, leaving body alone', async () => {
      stubPage({ scrollbar: 15, scrollY: 320 })
      const wrapper = mountSheet({ modelValue: false })
      await wrapper.setProps({ modelValue: true })

      expect(root.style.position).toBe('fixed')
      expect(root.style.top).toBe('-320px')
      expect(root.style.width).toBe('100%')
      expect(document.body.getAttribute('style')).toBeNull()
    })

    it('keeps an existing scrollbar so the page does not shift, and adds no padding', async () => {
      stubPage({ scrollbar: 15 })
      mountSheet()

      expect(root.style.overflowY).toBe('scroll')
      expect(root.style.paddingRight).toBe('')
      expect(document.body.style.paddingRight).toBe('')
    })

    it('adds no scrollbar to a page that had none', () => {
      stubPage({ scrollbar: 0 })
      mountSheet()

      expect(root.style.overflowY).toBe('')
    })

    it('restores the previous styles and scroll position on close', async () => {
      stubPage({ scrollbar: 15, scrollY: 320 })
      root.style.overflowY = 'auto'
      root.style.top = '5px'
      const wrapper = mountSheet({ modelValue: false })

      await wrapper.setProps({ modelValue: true })
      await wrapper.setProps({ modelValue: false })

      expect(root.style.position).toBe('')
      expect(root.style.top).toBe('5px')
      expect(root.style.overflowY).toBe('auto')
      expect(scrollTo).toHaveBeenCalledWith(0, 320)
    })

    it('restores the page when unmounted while open', () => {
      stubPage({ scrollbar: 15, scrollY: 80 })
      const wrapper = mountSheet()
      expect(root.style.position).toBe('fixed')

      wrapper.unmount()
      mounted.length = 0

      expect(root.getAttribute('style') ?? '').not.toContain('position')
      expect(scrollTo).toHaveBeenCalledWith(0, 80)
    })

    it('keeps the page locked until the last of several sheets closes, in any order', async () => {
      stubPage({ scrollbar: 15, scrollY: 320 })
      const first = mountSheet({ modelValue: false })
      const second = mountSheet({ modelValue: false })

      await first.setProps({ modelValue: true })
      // The page is pinned now, so a second sheet reads no scroll position.
      vi.spyOn(window, 'scrollY', 'get').mockReturnValue(0)
      await second.setProps({ modelValue: true })

      await first.setProps({ modelValue: false })
      expect(root.style.position).toBe('fixed')
      expect(scrollTo).not.toHaveBeenCalled()

      await second.setProps({ modelValue: false })
      expect(root.style.position).toBe('')
      expect(root.style.top).toBe('')
      expect(root.style.overflowY).toBe('')
      expect(scrollTo).toHaveBeenCalledTimes(1)
      expect(scrollTo).toHaveBeenCalledWith(0, 320)
    })

    it('keeps the scroll position a Vuetify blocking overlay saved, whichever closes first', async () => {
      stubPage({ scrollbar: 0, scrollY: 0 })
      root.classList.add('v-overlay-scroll-blocked')
      root.style.setProperty('--v-body-scroll-x', '-12px')
      root.style.setProperty('--v-body-scroll-y', '-800px')
      const wrapper = mountSheet({ modelValue: false })

      await wrapper.setProps({ modelValue: true })
      expect(root.style.top).toBe('-800px')
      expect(root.style.left).toBe('-12px')

      // The dialog closes first and Vuetify drops its class and properties.
      root.classList.remove('v-overlay-scroll-blocked')
      root.style.removeProperty('--v-body-scroll-x')
      root.style.removeProperty('--v-body-scroll-y')
      await wrapper.setProps({ modelValue: false })

      expect(root.style.position).toBe('')
      expect(scrollTo).toHaveBeenCalledWith(12, 800)
    })

    it('hands the position to a Vuetify overlay still open when the sheet closes first', async () => {
      stubPage({ scrollbar: 0, scrollY: 1500 })
      const wrapper = mountSheet({ modelValue: false })
      await wrapper.setProps({ modelValue: true })

      // A v-dialog opened from the sheet reads no scroll position from the pinned root.
      root.classList.add('v-overlay-scroll-blocked')
      root.style.setProperty('--v-body-scroll-y', '0px')
      await wrapper.setProps({ modelValue: false })

      expect(root.style.position).toBe('')
      expect(root.style.getPropertyValue('--v-body-scroll-y')).toBe('-1500px')
      expect(root.style.getPropertyValue('--v-body-scroll-x')).toBe('0px')
      expect(scrollTo).not.toHaveBeenCalled()
    })

    it('scrolls back itself when the Vuetify overlay closed before the sheet', async () => {
      stubPage({ scrollbar: 0, scrollY: 1500 })
      const wrapper = mountSheet({ modelValue: false })
      await wrapper.setProps({ modelValue: true })

      root.classList.add('v-overlay-scroll-blocked')
      root.classList.remove('v-overlay-scroll-blocked')
      await wrapper.setProps({ modelValue: false })

      expect(scrollTo).toHaveBeenCalledWith(0, 1500)
    })
  })
})
