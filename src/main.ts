import { createApp } from 'vue'

import 'vuetify/styles'
import './style.css'

import App from './App.vue'
import vuetify from './plugins/vuetify'

export const app = createApp(App)

app.use(vuetify)
app.mount('#app')
