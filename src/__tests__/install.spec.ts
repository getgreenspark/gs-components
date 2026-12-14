// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import {
  type App,
  type ComponentPublicInstance,
  type Ref,
  createApp,
  defineComponent,
  h,
  toRaw,
} from 'vue'
import { Tolgee, VueTolgee } from '@tolgee/vue'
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

  it.each(['before', 'after'])(
    "keeps the app's own Tolgee when the app installs it %s",
    (order) => {
      const appTolgee = Tolgee().init({ language: 'en', staticData: { en: { greeting: 'Hello' } } })
      const app = createApp(Root)
      if (order === 'before') app.use(VueTolgee, { tolgee: appTolgee })
      app.use(GsComponents)
      if (order === 'after') app.use(VueTolgee, { tolgee: appTolgee })

      const provides = app._context.provides as Record<string, Ref<{ tolgee: unknown }> | undefined>
      expect(toRaw(provides.tolgeeContext?.value.tolgee)).toBe(appTolgee)
    },
  )

  it('installs no Tolgee of its own', () => {
    const app = createApp(Root)
    app.use(GsComponents)

    expect((app._context.provides as Record<string, unknown>).tolgeeContext).toBeUndefined()
  })
})
