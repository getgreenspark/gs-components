// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { type App, type ComponentPublicInstance, createApp, defineComponent, h } from 'vue'
import vuetify from '@/plugins/vuetify'

import GsComponents from '../index'

const Root = defineComponent({ render: () => h('div') })

// Vuetify provides its theme under this symbol and adds `$vuetify` to every component with a mixin.
const providedTheme = (app: App) => {
  const provides = app._context.provides as Record<symbol, unknown>
  const key = Object.getOwnPropertySymbols(provides).find((s) => s.description === 'vuetify:theme')
  return key ? provides[key] : undefined
}
const mountRoot = (app: App) =>
  app.mount(document.createElement('div')) as ComponentPublicInstance & { $vuetify?: unknown }

describe('GsComponents plugin', () => {
  it('registers the components without installing a Vuetify of its own', () => {
    const app = createApp(Root)
    app.use(GsComponents)

    expect(app.component('GsSideSheet')).toBeDefined()
    expect(providedTheme(app)).toBeUndefined()
    expect(mountRoot(app).$vuetify).toBeUndefined()
    app.unmount()
  })

  it.each(['before', 'after'])('keeps the Vuetify the app installs %s it', (order) => {
    const app = createApp(Root)
    if (order === 'before') app.use(vuetify)
    app.use(GsComponents)
    if (order === 'after') app.use(vuetify)

    expect(providedTheme(app)).toBe(vuetify.theme)
    expect(mountRoot(app).$vuetify).toBeDefined()
    app.unmount()
  })
})
