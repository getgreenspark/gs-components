// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { computed, defineComponent, nextTick, ref } from 'vue'
import { VDialog } from 'vuetify/components'
import vuetify from '@/plugins/vuetify'

import GsSideSheet from '../GsSideSheet.vue'

vi.mock('@tolgee/vue', () => {
  const strings: Record<string, string> = { close: 'Close' }
  return { useTranslate: () => ({ t: computed(() => (key: string) => strings[key] ?? key) }) }
})

const mounted: VueWrapper[] = []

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
    global: { plugins: [vuetify], stubs: { transition: false } },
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
    expect(wrapper.emitted('close')).toHaveLength(1)

    // The panel is still leaving: another click reports nothing.
    closeButton()?.click()
    await nextTick()
    expect(wrapper.emitted('close')).toHaveLength(1)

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
    expect(wrapper.emitted('close')).toHaveLength(1)
    expect(scrim()).not.toBeNull()
    clickOutside(scrim()!)
    await vi.advanceTimersByTimeAsync(0)
    await vi.advanceTimersByTimeAsync(1000)

    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    expect(wrapper.emitted('close')).toHaveLength(1)
  })

  it('closes once on Escape', async () => {
    const wrapper = mountSheet()
    await settle()

    pressEscape()
    await nextTick()
    pressEscape()
    await nextTick()

    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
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
    expect(withHeader.emitted('close')).toHaveLength(1)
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

  it('passes extra attributes to the dialog', () => {
    mountSheet({ 'data-testid': 'sheet' })
    expect(dialog()!.getAttribute('data-testid')).toBe('sheet')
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
          <v-dialog v-model="confirm"><button class="yes" @click="onConfirm">Yes</button></v-dialog>
        </GsSideSheet>`,
      })
      const host = mount(Host, {
        attachTo: document.body,
        global: { plugins: [vuetify], stubs: { transition: false } },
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
        global: { plugins: [vuetify], stubs: { transition: false } },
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
        global: { plugins: [vuetify], stubs: { transition: false } },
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
        global: { plugins: [vuetify], stubs: { transition: false } },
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
