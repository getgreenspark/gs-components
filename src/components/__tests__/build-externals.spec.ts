import { describe, expect, it } from 'vitest'
import viteConfig from '../../../vite.config'

// A bundled copy of a Vuetify component keeps its own overlay stack, so its menu opens behind the
// app's dialogs (behind a v-dialog's z-index 2400). Every Vuetify import must come from the app.
const external = viteConfig.build?.rollupOptions?.external as (string | RegExp)[]
const isExternal = (id: string) =>
  external.some((rule) => (typeof rule === 'string' ? rule === id : rule.test(id)))

describe('library build', () => {
  it.each([
    'vuetify',
    'vuetify/components',
    'vuetify/components/VSelect',
    'vuetify/components/VMenu',
    'vuetify/directives',
    'vuetify/iconsets/mdi',
  ])('takes %s from the app instead of bundling it', (id) => {
    expect(isExternal(id)).toBe(true)
  })

  it('still bundles its own source', () => {
    expect(isExternal('./components/GsSelect.vue')).toBe(false)
    expect(isExternal('vuetify-like-package')).toBe(false)
  })
})
