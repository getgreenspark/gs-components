import { describe, expect, it } from 'vitest'
import viteConfig from '../../../vite.config'

// A bundled copy of a Vuetify component keeps its own overlay stack, so its menu opens behind the
// app's dialogs (behind a v-dialog's z-index 2400). Every Vuetify import must come from the app.
const rollup = viteConfig.build?.rollupOptions
const isExternal = rollup?.external as (id: string) => boolean
const output = Array.isArray(rollup?.output) ? rollup.output[0] : rollup?.output
const globalOf = output?.globals as (id: string) => string | undefined

describe('library build', () => {
  it.each([
    'vue',
    'vuetify',
    'vuetify/components',
    'vuetify/components/VSelect',
    'vuetify/components/VMenu',
    'vuetify/directives',
  ])('takes %s from the app instead of bundling it', (id) => {
    expect(isExternal(id)).toBe(true)
  })

  it.each(['./components/GsSelect.vue', 'vuetify-like-package', 'vuetify/iconsets/mdi'])(
    'bundles %s',
    (id) => {
      expect(isExternal(id)).toBe(false)
    },
  )

  it.each([
    ['vue', 'Vue'],
    ['vuetify', 'Vuetify'],
    ['vuetify/components/VSelect', 'Vuetify.components'],
    ['vuetify/directives', 'Vuetify.directives'],
  ])('reads %s from the %s browser global', (id, global) => {
    expect(globalOf(id)).toBe(global)
  })

  it("keeps the UMD build's own global name", () => {
    expect(globalOf('GsComponents')).toBeUndefined()
  })
})
