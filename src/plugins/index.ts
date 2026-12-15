import { type App } from 'vue'
import { VueTolgee } from '@tolgee/vue'
import tolgee from '@/plugins/tolgee'

// Not Vuetify: the app installs its own, which the library shares, and a second instance would replace
// the app's theme, icons, defaults and display.
export function registerPlugins(app: App): void {
  app.use(VueTolgee, { tolgee })
}
