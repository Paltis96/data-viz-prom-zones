import './assets/main.css'

import { createApp } from 'vue'
import { autoAnimatePlugin } from '@formkit/auto-animate/vue'

import App from './App.vue'
import { applyUiTheme } from './theme'

applyUiTheme()

createApp(App).use(autoAnimatePlugin).mount('#app')
