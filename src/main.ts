import { createApp } from 'vue'
import App from './App.vue'
import './assets/styles/base.css'
import { initLocale } from './composables/useI18n'
import { initTheme } from './composables/useTheme'

initLocale()
initTheme()

createApp(App).mount('#app')
