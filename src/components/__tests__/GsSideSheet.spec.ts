// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { computed, defineComponent, h, nextTick, ref } from 'vue'
import { VDialog, VListItem, VMenu } from 'vuetify/components'
import vuetify from '@/plugins/vuetify'

import GsSideSheet from '../GsSideSheet.vue'

vi.mock('@/helpers/translate', () => {
  const strings: Record<string, string> = { close: 'Close' }
  return {
    useLibraryTranslate: () => ({ t: computed(() => (key: string) => strings[key] ?? key) }),
  }
})

const mounted: VueWrapper[] = []
const mountGlobal = { plugins: [vuetify], stubs: { transition: false } }

// The sheet is a Vuetify dialog, which renders into an overlay container in the body.
const dialogs = () => Array.from(document.body.querySelectorAll<HTMLElement>('[role="dialog"]'))
const dialog = () => dialogs()[0] ?? null
const panel = () => document.body.querySelector<HTMLElement>('.gs-side-sheet')
const scrim = () => document.body.querySelector<HTMLElement>('.v-overlay__scrim')
const closeButton = () => document.body.querySelector<HTMLButtonElement>('.gs-side-sheet__close')
// Vuetify reads its overlay stack after a timeout, and the transitions end on a frame.
const settle = () => new Promise((resolve) => setTimeout(resolve, 30))

function mountSheet(
  props: Record<string, unknown> = {},
  slots: Record<string, string> = { default: '<p>Body</p>' },
) {
  // Like a parent with `v-model`: the sheet closes when it asks to.
  const wrapper = mount(GsSideSheet, {
    props: {
      modelValue: true,
      title: 'Fern & Field',
      'onUpdate:modelValue': (value: boolean) => wrapper.setProps({ modelValue: value }),
      ...props,
    },
    slots,
    attachTo: document.body,
    global: mountGlobal,
  })
  mounted.push(wrapper)
  return wrapper
}

function pressEscape() {
  document.body.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
  )
}

function clickOutside(el: HTMLElement) {
  el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
  el.dispatchEvent(new MouseEvent('click', { bubbles: true }))
}

describe('GsSideSheet', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
    document.documentElement.removeAttribute('style')
    // jsdom has no visual viewport, which Vuetify's overlays read.
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    )
    vi.stubGlobal('visualViewport', {
      width: 1024,
      height: 768,
      scale: 1,
      addEventListener: () => {},
      removeEventListener: () => {},
    })
  })

  afterEach(() => {
    mounted.splice(0).forEach((wrapper) => wrapper.unmount())
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('renders nothing while closed and a dialog in the body when open', async () => {
    const wrapper = mountSheet({ modelValue: false })
    expect(dialog()).toBeNull()

    await wrapper.setProps({ modelValue: true })
    expect(dialog()).not.toBeNull()
    expect(scrim()).not.toBeNull()
    expect(wrapper.element.contains(dialog())).toBe(false)

    await wrapper.setProps({ modelValue: false })
    await settle()
    expect(panel()?.closest('.v-overlay--active') ?? null).toBeNull()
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
    const withHeader = dialogs()[1]!
    expect(withHeader.getAttribute('aria-label')).toBe('Fern & Field')
    expect(withHeader.hasAttribute('aria-labelledby')).toBe(false)
  })

  it('closes from the close button, with the translated or given label, reporting it once', async () => {
    const wrapper = mountSheet()
    expect(closeButton()!.getAttribute('aria-label')).toBe('Close')

    closeButton()!.click()
    await nextTick()

    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])

    // The panel is still leaving: another click reports nothing.
    closeButton()?.click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])

    await wrapper.setProps({ modelValue: true, closeLabel: 'Schliessen' })
    expect(closeButton()!.getAttribute('aria-label')).toBe('Schliessen')
  })

  it('closes once when the scrim is clicked, even when it is clicked again while it leaves', async () => {
    const wrapper = mountSheet()

    // Fake timers hold the leave transition (it ends on an animation frame), so that the scrim is
    // still there for the second click however fast or slow the machine is.
    vi.useFakeTimers()
    await vi.advanceTimersByTimeAsync(0)
    clickOutside(scrim()!)
    await vi.advanceTimersByTimeAsync(0)
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    expect(scrim()).not.toBeNull()
    clickOutside(scrim()!)
    await vi.advanceTimersByTimeAsync(0)
    await vi.advanceTimersByTimeAsync(1000)

    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
  })

  it('closes once on Escape', async () => {
    const wrapper = mountSheet()
    await settle()

    pressEscape()
    await nextTick()
    pressEscape()
    await nextTick()

    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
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

    wrapper.unmount()
    mounted.length = 0

    const withHeader = mountSheet(
      { title: undefined, ariaLabel: 'Integration' },
      {
        header: `<template #header="{ close }"><button class="header-slot" @click="close">Eyebrow</button></template>`,
      },
    )
    expect(dialog()!.querySelector('h2')).toBeNull()

    dialog()!.querySelector<HTMLButtonElement>('.header-slot')!.click()
    expect(withHeader.emitted('update:modelValue')).toEqual([[false]])
  })

  it('keeps the header and footer outside the body, which alone holds the default slot', () => {
    mountSheet(
      {},
      {
        default: Array.from({ length: 40 }, (_, i) => `<p class="line">Line ${i + 1}</p>`).join(''),
        footer: '<button class="footer-slot">Save</button>',
      },
    )
    // jsdom has no layout: the column is the panel's own children, header, body and footer in that order.
    const parts = Array.from(panel()!.children).map((child) => child.className)
    expect(parts).toEqual(['gs-side-sheet__header', 'gs-side-sheet__body', 'gs-side-sheet__footer'])
    const body = panel()!.querySelector('.gs-side-sheet__body')!
    expect(body.querySelectorAll('.line')).toHaveLength(40)
    expect(body.querySelector('.gs-side-sheet__close, .footer-slot')).toBeNull()
    expect(panel()!.querySelector('.gs-side-sheet__footer .footer-slot')).not.toBeNull()
  })

  it('omits the footer when the slot is empty', () => {
    mountSheet()
    expect(dialog()!.querySelector('.gs-side-sheet__footer')).toBeNull()
  })

  it('reads a number, or a string without a unit, as pixels, and any other string as given', async () => {
    const wrapper = mountSheet()
    expect(panel()!.style.width).toBe('760px')

    await wrapper.setProps({ width: 520 })
    expect(panel()!.style.width).toBe('520px')

    await wrapper.setProps({ width: '560' })
    expect(panel()!.style.width).toBe('560px')

    await wrapper.setProps({ width: '40vw' })
    expect(panel()!.style.width).toBe('40vw')
  })

  it('puts extra attributes on the visible panel and merges class and content-class into its own', () => {
    mountSheet({
      'data-testid': 'sheet',
      id: 'detail',
      class: 'mine',
      'content-class': 'wide',
    })

    const target = document.body.querySelector<HTMLElement>('[data-testid="sheet"]')!
    expect(target).toBe(panel())
    expect(panel()!.id).toBe('detail')
    expect(panel()!.classList.contains('gs-side-sheet')).toBe(true)
    expect(panel()!.classList.contains('mine')).toBe(true)
    expect(panel()!.classList.contains('wide')).toBe(true)
    // The role and the name stay on the dialog root.
    expect(dialog()!.hasAttribute('data-testid')).toBe(false)
    expect(dialog()!.getAttribute('aria-labelledby')).not.toBeNull()
  })

  it('puts role and aria attributes on the dialog root, where a consumer name replaces the default', () => {
    mountSheet(
      {
        title: undefined,
        'aria-labelledby': 'store-name',
        'aria-describedby': 'help',
        role: 'alertdialog',
        'data-testid': 'sheet',
      },
      { header: '<span id="store-name">Store</span>' },
    )

    const root = document.body.querySelector<HTMLElement>('.v-overlay.v-dialog')!
    expect(root.getAttribute('aria-labelledby')).toBe('store-name')
    expect(root.getAttribute('aria-describedby')).toBe('help')
    expect(root.getAttribute('role')).toBe('alertdialog')
    expect(panel()!.hasAttribute('aria-labelledby')).toBe(false)
    expect(panel()!.getAttribute('data-testid')).toBe('sheet')
  })

  it('leaves out the footer when its slot renders nothing visible', () => {
    mountSheet({}, { default: '<p>Body</p>', footer: '<button v-if="false">Save</button>  ' })
    expect(dialog()!.querySelector('.gs-side-sheet__footer')).toBeNull()

    mountSheet({}, { default: '<p>Body</p>', footer: '<button>Save</button>' })
    expect(document.body.querySelectorAll('.gs-side-sheet__footer')).toHaveLength(1)
  })

  it('emits after-leave when the slide-out has ended, rather than passing it to the panel', async () => {
    const onAfterLeave = vi.fn()
    const wrapper = mountSheet({ modelValue: false, onAfterLeave })

    await wrapper.setProps({ modelValue: true })
    await settle()
    expect(onAfterLeave).not.toHaveBeenCalled()

    await wrapper.setProps({ modelValue: false })
    await vi.waitFor(() => expect(onAfterLeave).toHaveBeenCalledTimes(1))
  })

  it('removes the body once closed', async () => {
    const body = () => document.body.querySelector('.kept')
    const onAfterLeave = vi.fn()
    const wrapper = mountSheet(
      { modelValue: false, onAfterLeave },
      { default: '<p class="kept">Body</p>' },
    )
    await wrapper.setProps({ modelValue: true })
    await vi.waitFor(() => expect(body()).not.toBeNull())
    await wrapper.setProps({ modelValue: false })
    await vi.waitFor(() => expect(onAfterLeave).toHaveBeenCalledTimes(1))
    await settle()
    expect(body()).toBeNull()
  })

  it("watches the page's presses only while a sheet is mounted", () => {
    const add = vi.spyOn(document, 'addEventListener')
    const remove = vi.spyOn(document, 'removeEventListener')
    const pressListeners = (spy: typeof add) =>
      spy.mock.calls.filter(([type]) => type === 'pointerdown' || type === 'pointerup').length

    const first = mountSheet({ modelValue: false })
    const second = mountSheet({ modelValue: false })
    expect(pressListeners(add)).toBe(2)
    // Unmounted here, not by afterEach.
    mounted.splice(0)

    first.unmount()
    expect(pressListeners(remove)).toBe(0)
    second.unmount()
    expect(pressListeners(remove)).toBe(2)

    add.mockRestore()
    remove.mockRestore()
  })

  it('calls the footer slot once per render, and counts a component as footer content', async () => {
    const counts = { body: 0, footer: 0 }
    const Empty = defineComponent({ render: () => null })
    mountSheet(
      {},
      {
        default: (() => (counts.body++, h('p', 'Body'))) as unknown as string,
        footer: (() => (counts.footer++, h(Empty))) as unknown as string,
      },
    )
    await settle()

    expect(counts.footer).toBe(counts.body)
    // A component always counts: the caller puts `v-if` on the slot template to hide the wrapper.
    expect(document.body.querySelector('.gs-side-sheet__footer')).not.toBeNull()
  })

  describe('Escape', () => {
    function escapeOn(target: HTMLElement, init: KeyboardEventInit = {}) {
      target.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true, ...init }),
      )
    }

    it('does not close during IME composition, nor when a control inside already handled it', async () => {
      const wrapper = mountSheet({}, { default: '<input class="field" />' })
      await settle()
      const field = dialog()!.querySelector<HTMLInputElement>('.field')!
      field.focus()

      escapeOn(field, { isComposing: true })
      escapeOn(field, { keyCode: 229 })
      field.addEventListener('keydown', (event) => event.preventDefault(), { once: true })
      escapeOn(field)
      await settle()
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()

      escapeOn(field)
      await settle()
      expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    })
  })

  describe('focus', () => {
    it('returns to the element that had it when the sheet closes', async () => {
      const opener = document.createElement('button')
      document.body.appendChild(opener)
      opener.focus()

      const wrapper = mountSheet({ modelValue: false })
      await wrapper.setProps({ modelValue: true })
      await settle()
      expect(opener.isConnected).toBe(true)

      await wrapper.setProps({ modelValue: false })
      await settle()
      expect(document.activeElement).toBe(opener)
    })

    it('does not return to an opener that has left the page', async () => {
      const opener = document.createElement('button')
      document.body.appendChild(opener)
      opener.focus()

      const wrapper = mountSheet({ modelValue: false })
      await wrapper.setProps({ modelValue: true })
      opener.remove()
      await wrapper.setProps({ modelValue: false })
      await settle()

      expect(document.activeElement).not.toBe(opener)
    })

    it('returns to the activator of a menu the sheet was opened from', async () => {
      const Host = defineComponent({
        components: { GsSideSheet, VMenu, VListItem },
        setup: () => ({ menu: ref(false), sheet: ref(false) }),
        template: `<v-menu v-model="menu">
            <template #activator="{ props }"><button class="activator" v-bind="props">Menu</button></template>
            <v-list-item class="item" title="View" @click="sheet = true" />
          </v-menu>
          <GsSideSheet v-model="sheet" title="Detail"><p>Body</p></GsSideSheet>`,
      })
      const host = mount(Host, { attachTo: document.body, global: mountGlobal })
      mounted.push(host)
      host.vm.menu = true
      await settle()
      const item = document.body.querySelector<HTMLElement>('.item')!
      item.focus()

      item.click()
      await settle()
      expect(item.isConnected).toBe(false)
      host.vm.sheet = false
      await settle()

      expect(document.activeElement).toBe(document.body.querySelector('.activator'))
    })

    it('keeps the focused control as the opener inside an overlay that is not a Vuetify menu', async () => {
      const outer = document.createElement('button')
      outer.setAttribute('aria-controls', 'popup')
      const popup = document.createElement('div')
      popup.id = 'popup'
      popup.className = 'v-overlay v-overlay--active'
      const inner = document.createElement('button')
      popup.appendChild(inner)
      document.body.append(outer, popup)
      inner.focus()

      const wrapper = mountSheet({ modelValue: false })
      await wrapper.setProps({ modelValue: true })
      await settle()
      await wrapper.setProps({ modelValue: false })
      await settle()

      expect(document.activeElement).toBe(inner)
    })

    it('returns to the control that was pressed when a mouse click did not focus it', async () => {
      const opener = document.createElement('button')
      document.body.appendChild(opener)
      // A closed sheet is in the page before the press that opens it.
      const wrapper = mountSheet({ modelValue: false })
      // Safari and Firefox on macOS: the press does not move focus.
      opener.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }))
      expect(document.activeElement).toBe(document.body)

      await wrapper.setProps({ modelValue: true })
      await settle()
      await wrapper.setProps({ modelValue: false })
      await settle()

      expect(document.activeElement).toBe(opener)
    })

    it('returns to the clicked control when the sheet is mounted open by that click', async () => {
      const opener = document.createElement('button')
      document.body.appendChild(opener)
      // Safari: the click did not move focus, and no sheet was there to see the press. A browser still
      // gives the click as `window.event` when Vue renders in the click's microtask; jsdom does not.
      const click = new MouseEvent('click', { bubbles: true })
      opener.dispatchEvent(click)
      const current = vi.spyOn(window, 'event', 'get').mockReturnValue(click)
      const wrapper = mountSheet()
      current.mockRestore()
      await settle()

      await wrapper.setProps({ modelValue: false })
      await settle()

      expect(document.activeElement).toBe(opener)
    })

    it.each(['at once', 'after the first one has closed'])(
      "returns to the first sheet's opener when a sheet opened from it closes %s",
      async (when) => {
        const Host = defineComponent({
          components: { GsSideSheet },
          setup: () => ({ list: ref(false), detail: ref(false) }),
          template: `<button class="opener">Open</button>
            <GsSideSheet v-model="list" title="List">
              <button class="row" @click="list = false; detail = true">Row</button>
            </GsSideSheet>
            <GsSideSheet v-model="detail" title="Detail"><p>Body</p></GsSideSheet>`,
        })
        const host = mount(Host, { attachTo: document.body, global: mountGlobal })
        mounted.push(host)
        const opener = document.body.querySelector<HTMLElement>('.opener')!
        opener.focus()
        host.vm.list = true
        await settle()
        const row = document.body.querySelector<HTMLElement>('.row')!
        row.focus()
        row.click()
        if (when === 'at once') {
          await nextTick()
        } else {
          await vi.waitFor(() => expect(row.isConnected).toBe(false))
          expect(dialog()?.contains(document.activeElement)).toBe(true)
        }

        host.vm.detail = false
        await settle()
        expect(document.activeElement).toBe(opener)
      },
    )

    it('returns to the pressed control when Safari focused a container of it instead', async () => {
      const container = document.createElement('div')
      container.tabIndex = -1
      const opener = document.createElement('button')
      container.appendChild(opener)
      document.body.appendChild(container)
      const wrapper = mountSheet({ modelValue: false })
      // Safari: the press focuses the nearest focusable ancestor, such as a dialog's content.
      opener.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }))
      container.focus()

      await wrapper.setProps({ modelValue: true })
      await settle()
      await wrapper.setProps({ modelValue: false })
      await settle()

      expect(document.activeElement).toBe(opener)
    })

    it('does not return to a control pressed long before the sheet opened from code', async () => {
      const pressedEarlier = document.createElement('button')
      document.body.appendChild(pressedEarlier)
      const now = Date.now()
      const clock = vi.spyOn(Date, 'now').mockReturnValue(now)
      pressedEarlier.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }))
      pressedEarlier.dispatchEvent(new MouseEvent('pointerup', { bubbles: true }))
      clock.mockReturnValue(now + 5 * 60_000)

      const wrapper = mountSheet({ modelValue: false })
      await wrapper.setProps({ modelValue: true })
      await settle()
      await wrapper.setProps({ modelValue: false })
      await settle()

      expect(document.activeElement).not.toBe(pressedEarlier)
    })

    it('does not try to focus an opener that is still in the page but hidden', async () => {
      const holder = document.createElement('div')
      const opener = document.createElement('button')
      holder.appendChild(opener)
      document.body.appendChild(holder)
      opener.focus()

      const wrapper = mountSheet({ modelValue: false })
      await wrapper.setProps({ modelValue: true })
      // Focus moves into the sheet once it has entered.
      await vi.waitFor(() => expect(panel()!.contains(document.activeElement)).toBe(true))
      // Like a dialog that closed as the sheet opened and is kept mounted.
      holder.style.display = 'none'
      await wrapper.setProps({ modelValue: false })
      await settle()

      expect(document.activeElement).not.toBe(opener)
    })

    it('leaves focus where a consumer moved it after closing', async () => {
      const opener = document.createElement('button')
      const field = document.createElement('input')
      document.body.append(opener, field)
      opener.focus()

      const wrapper = mountSheet({ modelValue: false })
      await wrapper.setProps({ modelValue: true })
      await settle()

      await wrapper.setProps({ modelValue: false })
      field.focus()
      await settle()

      expect(document.activeElement).toBe(field)
    })

    it('returns to the opener when the parent unmounts the open sheet', async () => {
      const opener = document.createElement('button')
      document.body.appendChild(opener)
      opener.focus()
      const Host = defineComponent({
        components: { GsSideSheet },
        setup: () => ({ show: ref(true) }),
        template: `<GsSideSheet v-if="show" :model-value="true" title="Detail" @update:model-value="show = false"><p>Body</p></GsSideSheet>`,
      })
      const host = mount(Host, { attachTo: document.body, global: mountGlobal })
      mounted.push(host)
      await settle()
      closeButton()!.focus()

      closeButton()!.click()
      await settle()

      expect(host.vm.show).toBe(false)
      expect(document.activeElement).toBe(opener)
    })

    it('returns to the opener when a confirm dialog opened from the sheet is what closes it', async () => {
      const opener = document.createElement('button')
      document.body.appendChild(opener)
      opener.focus()

      const Host = defineComponent({
        components: { GsSideSheet, VDialog },
        setup() {
          const sheet = ref(false)
          const confirm = ref(false)
          const onConfirm = () => {
            confirm.value = false
            sheet.value = false
          }
          return { sheet, confirm, onConfirm }
        },
        template: `<GsSideSheet v-model="sheet" title="Detail">
          <button class="ask" @click="confirm = true">Delete</button>
          <v-dialog v-model="confirm" :retain-focus="false"><button class="yes" @click="onConfirm">Yes</button></v-dialog>
        </GsSideSheet>`,
      })
      // No `retain-focus`: jsdom can end the enter transition before Vuetify's timer has made the dialog the
      // only top one, and then the two focus traps pull focus from each other without end.
      const host = mount(Host, {
        attachTo: document.body,
        global: mountGlobal,
      })
      mounted.push(host)
      host.vm.sheet = true
      await settle()
      host.vm.confirm = true
      await settle()
      const yes = document.body.querySelector<HTMLElement>('.yes')!
      yes.focus()

      yes.click()
      await settle()

      expect(document.activeElement).toBe(opener)
    })
  })

  describe('with other overlays', () => {
    const Host = defineComponent({
      components: { GsSideSheet, VDialog },
      props: { sheetFirst: { type: Boolean, default: true } },
      setup() {
        const sheet = ref(false)
        const inner = ref(false)
        return { sheet, inner }
      },
      template: `<GsSideSheet v-model="sheet" title="Detail">
        <v-dialog v-model="inner"><p class="inner">Inner</p></v-dialog>
      </GsSideSheet>`,
    })

    it('closes only the dialog opened from the sheet on Escape', async () => {
      const host = mount(Host, {
        attachTo: document.body,
        global: mountGlobal,
      })
      mounted.push(host)
      host.vm.sheet = true
      await settle()
      host.vm.inner = true
      await settle()

      pressEscape()
      await settle()

      expect(host.vm.inner).toBe(false)
      expect(host.vm.sheet).toBe(true)

      pressEscape()
      await settle()
      expect(host.vm.sheet).toBe(false)
    })

    it('renders the dialog opened from the sheet above it', async () => {
      const host = mount(Host, {
        attachTo: document.body,
        global: mountGlobal,
      })
      mounted.push(host)
      host.vm.sheet = true
      await settle()
      host.vm.inner = true
      await settle()

      const [sheet, inner] = dialogs()
      expect(Number(inner!.style.zIndex)).toBeGreaterThan(Number(sheet!.style.zIndex))
    })

    it('can be opened from a dialog and renders above it', async () => {
      const FromDialog = defineComponent({
        components: { GsSideSheet, VDialog },
        setup() {
          const outer = ref(true)
          const sheet = ref(false)
          return { outer, sheet }
        },
        template: `<v-dialog v-model="outer"><p>Outer</p></v-dialog>
          <GsSideSheet v-model="sheet" title="Detail"><p>Body</p></GsSideSheet>`,
      })
      const host = mount(FromDialog, {
        attachTo: document.body,
        global: mountGlobal,
      })
      mounted.push(host)
      await settle()
      host.vm.sheet = true
      await settle()

      const [outer, sheet] = dialogs()
      expect(Number(sheet!.style.zIndex)).toBeGreaterThan(Number(outer!.style.zIndex))

      pressEscape()
      await settle()
      expect(host.vm.sheet).toBe(false)
      expect(host.vm.outer).toBe(true)
    })
  })
})
