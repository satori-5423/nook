import { computed, ref } from 'vue'

export type ThemePreference = 'system' | 'light' | 'dark'
type ResolvedTheme = 'light' | 'dark'

const STORAGE_KEY = 'satori-theme'
const preferenceOrder: ThemePreference[] = ['system', 'light', 'dark']

function readPreference(): ThemePreference {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'system'
  } catch {
    return 'system'
  }
}

const preference = ref<ThemePreference>(readPreference())
const systemPrefersDark = ref(false)

const resolvedTheme = computed<ResolvedTheme>(() => {
  if (preference.value === 'system') {
    return systemPrefersDark.value ? 'dark' : 'light'
  }
  return preference.value
})

function applyTheme() {
  document.documentElement.dataset.theme = resolvedTheme.value
  document.documentElement.style.colorScheme = resolvedTheme.value

  const themeColor = document.querySelector('meta[name="theme-color"]')
  themeColor?.setAttribute('content', resolvedTheme.value === 'dark' ? '#1c1725' : '#fbf7f4')
}

let initialized = false

export function initTheme() {
  if (initialized) return
  initialized = true

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  systemPrefersDark.value = mediaQuery.matches

  mediaQuery.addEventListener('change', (event) => {
    systemPrefersDark.value = event.matches
    applyTheme()
  })

  applyTheme()
}

export function useTheme() {
  function cycleTheme() {
    const currentIndex = preferenceOrder.indexOf(preference.value)
    const next = preferenceOrder[(currentIndex + 1) % preferenceOrder.length] ?? 'system'

    preference.value = next

    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage failures in private browsing modes.
    }

    applyTheme()
  }

  return {
    preference,
    resolvedTheme,
    cycleTheme,
  }
}
