import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3-vite'

import { registerPlugins } from '../src/plugins'
import vuetify from '../src/plugins/vuetify'

setup((app) => {
  registerPlugins(app)
  app.use(vuetify)
})

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      toc: true,
      canvas: {
        layout: 'centered',
      },
    },
    layout: 'centered',
  },
}

export default preview
