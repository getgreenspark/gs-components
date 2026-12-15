// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { VDialog } from 'vuetify/components'
import vuetify from '@/plugins/vuetify'

import GsTooltip from '../GsTooltip.vue'

// jsdom has neither; Vuetify's overlay positioning reads them when the tooltip opens.
vi.stubGlobal('visualViewport', new EventTarget())
vi.stubGlobal(
  'ResizeObserver',
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
)

const mounted: VueWrapper[] = []

// The tooltip opens and closes after a 100ms delay, and renders into a container in the body.
const settle = async () => {
  await flushPromises()
  await new Promise((resolve) => setTimeout(resolve, 150))
  await flushPromises()
}
// The content stays in the page once shown, hidden while the tooltip is closed.
const shownText = () => {
  const content = document.body.querySelector<HTMLElement>('.v-tooltip .v-overlay__content')
  return content && content.style.display !== 'none' ? content.textContent : null
}

function mountTooltip(slots: Record<string, string> = {}) {
  const wrapper = mount(GsTooltip, {
    props: { text: 'Order automation' },
    slots,
    attachTo: document.body,
    global: { plugins: [vuetify], stubs: { transition: false } },
  })
  mounted.push(wrapper)
  return wrapper
}

const spanActivator = {
  activator: `<template #activator="{ props }">
    <span class="label" v-bind="props">+2</span>
  </template>`,
}
const buttonActivator = {
  activator: `<template #activator="{ props }">
    <button type="button" class="opener" v-bind="props">Open</button>
  </template>`,
}

describe('GsTooltip', () => {
  afterEach(() => {
    for (const wrapper of mounted.splice(0)) wrapper.unmount()
    document.body.innerHTML = ''
  })

  it('leaves a mouse click on its activator to the activator: the click bubbles and the tooltip stays', async () => {
    const onParentClick = vi.fn()
    const wrapper = mount(
      {
        components: { GsTooltip },
        template: `<div @click="onParentClick"><GsTooltip text="Order automation">
          <template #activator="{ props }">
            <button type="button" class="opener" v-bind="props">Open</button>
          </template>
        </GsTooltip></div>`,
        setup: () => ({ onParentClick }),
      },
      { attachTo: document.body, global: { plugins: [vuetify], stubs: { transition: false } } },
    )
    mounted.push(wrapper)
    const opener = wrapper.get('.opener')

    await opener.trigger('mouseenter')
    await settle()
    await opener.trigger('click')
    await settle()

    expect(onParentClick).toHaveBeenCalledTimes(1)
    expect(shownText()).toBe('Order automation')
  })

  it('draws at its own low z-index outside overlays, and above a dialog it opens in', async () => {
    const outside = mountTooltip(buttonActivator)
    await outside.get('.opener').trigger('mouseenter')
    await settle()
    const overlay = () =>
      Array.from(document.body.querySelectorAll<HTMLElement>('.v-tooltip')).at(-1) ?? null
    expect(overlay()?.style.zIndex).toBe('2')
    outside.unmount()
    mounted.splice(0)

    const inDialog = mount(
      {
        components: { GsTooltip, VDialog },
        template: `<v-dialog :model-value="true"><GsTooltip text="Order automation">
          <template #activator="{ props }">
            <button type="button" class="opener" v-bind="props">Open</button>
          </template>
        </GsTooltip></v-dialog>`,
      },
      { attachTo: document.body, global: { plugins: [vuetify], stubs: { transition: false } } },
    )
    mounted.push(inDialog)
    await settle()
    document.body.querySelector<HTMLElement>('.opener')?.dispatchEvent(new MouseEvent('mouseenter'))
    await settle()
    const dialogZ = Number(document.body.querySelector<HTMLElement>('.v-dialog')?.style.zIndex)
    expect(dialogZ).toBeGreaterThan(2)
    expect(Number(overlay()?.style.zIndex)).toBeGreaterThan(dialogZ)
  })

  it.each(['touch', 'pen'])(
    'opens and closes on a %s tap on an activator that is not an action',
    async (pointerType) => {
      const wrapper = mountTooltip(spanActivator)
      const opener = wrapper.get('.label')

      await opener.trigger('pointerdown', { pointerType })
      await opener.trigger('click')
      await settle()
      expect(shownText()).toBe('Order automation')

      await opener.trigger('pointerdown', { pointerType })
      await opener.trigger('click')
      await settle()
      expect(shownText()).toBeNull()
    },
  )

  it('stays closed on a tap on an activator that is an action, so it does not cover what the tap opened', async () => {
    const wrapper = mountTooltip(buttonActivator)
    const opener = wrapper.get('.opener')

    await opener.trigger('pointerdown', { pointerType: 'touch' })
    await opener.trigger('click')
    await settle()
    expect(shownText()).toBeNull()
  })

  it('ignores the mouseenter a browser sends for a tap, and opens on a mouse hover after it', async () => {
    const wrapper = mountTooltip(buttonActivator)
    const opener = wrapper.get('.opener')

    // Safari and Firefox: the event has no `sourceCapabilities` to tell it from a hover.
    await opener.trigger('pointerenter', { pointerType: 'touch' })
    await opener.trigger('pointerdown', { pointerType: 'touch' })
    await opener.trigger('mouseenter')
    await settle()
    expect(shownText()).toBeNull()

    // No click came, as when the touch became a scroll.
    await opener.trigger('pointerenter', { pointerType: 'mouse' })
    await opener.trigger('mouseenter')
    await settle()
    expect(shownText()).toBe('Order automation')
  })

  it('stays closed on a tap on an activator inside an action, such as a clickable card', async () => {
    const wrapper = mount(
      {
        components: { GsTooltip },
        template: `<div role="button" class="card"><gs-tooltip text="Order automation">
          <template #activator="{ props }"><span class="kind" v-bind="props">K</span></template>
        </gs-tooltip></div>`,
      },
      { attachTo: document.body, global: { plugins: [vuetify], stubs: { transition: false } } },
    )
    mounted.push(wrapper)
    const kind = wrapper.get('.kind')

    await kind.trigger('pointerdown', { pointerType: 'touch' })
    await kind.trigger('click')
    await settle()
    expect(shownText()).toBeNull()
  })

  it('stays closed on a tap on a control inside its activator, such as a switch', async () => {
    const wrapper = mountTooltip({
      activator: `<template #activator="{ props }">
        <span class="wrap" v-bind="props"><input type="checkbox" class="switch" /></span>
      </template>`,
    })
    const control = wrapper.get('.switch')

    await control.trigger('pointerdown', { pointerType: 'touch' })
    await control.trigger('click')
    await settle()
    expect(shownText()).toBeNull()
  })

  it('stays closed on a tap on an activator inside a radio card', async () => {
    const wrapper = mount(
      {
        components: { GsTooltip },
        template: `<div role="radio" aria-checked="false"><gs-tooltip text="Order automation">
          <template #activator="{ props }"><span class="kind" v-bind="props">K</span></template>
        </gs-tooltip></div>`,
      },
      { attachTo: document.body, global: { plugins: [vuetify], stubs: { transition: false } } },
    )
    mounted.push(wrapper)
    const kind = wrapper.get('.kind')

    await kind.trigger('pointerdown', { pointerType: 'touch' })
    await kind.trigger('click')
    await settle()
    expect(shownText()).toBeNull()
  })

  it('lets a click on its activator reach the elements around it', async () => {
    const onCardClick = vi.fn()
    const wrapper = mount(
      {
        components: { GsTooltip },
        template: `<div class="card" @click="onCardClick">
          <gs-tooltip text="Order automation">
            <template #activator="{ props }"><span class="kind" v-bind="props">K</span></template>
          </gs-tooltip>
        </div>`,
        setup: () => ({ onCardClick }),
      },
      { attachTo: document.body, global: { plugins: [vuetify], stubs: { transition: false } } },
    )
    mounted.push(wrapper)

    await wrapper.get('.kind').trigger('click')
    expect(onCardClick).toHaveBeenCalledTimes(1)
  })

  it('opens and closes on a click on the default info icon', async () => {
    const wrapper = mountTooltip()
    const icon = wrapper.get('.gs-tooltip__icon-wrapper')

    await icon.trigger('click')
    await settle()
    expect(shownText()).toBe('Order automation')

    await icon.trigger('click')
    await settle()
    expect(shownText()).toBeNull()
  })
})
