import { createApp } from 'vue'

import 'vuetify/styles'
import './style.css'

import App from './App.vue'
import { registerPlugins } from './plugins'
import vuetify from './plugins/vuetify'

export const app = createApp(App)

registerPlugins(app)
app.use(vuetify)
app.mount('#app')
