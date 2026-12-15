import { createApp } from 'vue'
import App from './App.vue'
import './assets/styles/base.css'
import { initLocale } from './composables/useI18n'
import { initTheme } from './composables/useTheme'

function lockViewportTouch() {
  document.addEventListener(
    'touchmove',
    (event) => {
      if (event.touches.length > 1) return

      const target = event.target
      if (target instanceof Element) {
        const scroller = target.closest('.hero')
        if (scroller instanceof HTMLElement && scroller.scrollHeight > scroller.clientHeight + 1) {
          return
        }
      }

      event.preventDefault()
    },
    { passive: false },
  )
}

initLocale()
initTheme()
lockViewportTouch()

createApp(App).mount('#app')
