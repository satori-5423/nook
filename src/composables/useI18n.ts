import { computed, ref } from 'vue'
import { isLocale, locales, type Locale } from '@/locales'

const STORAGE_KEY = 'satori-locale'

function readStoredLocale(): Locale | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored && isLocale(stored) ? stored : null
  } catch {
    return null
  }
}

function detectLocale(): Locale {
  const stored = readStoredLocale()
  if (stored) return stored

  const languages =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language]

  for (const raw of languages) {
    if (!raw) continue
    const language = raw.toLowerCase()

    if (language.startsWith('zh')) {
      return language.includes('tw') ||
        language.includes('hk') ||
        language.includes('mo') ||
        language.includes('hant')
        ? 'zh-TW'
        : 'zh-CN'
    }

    if (language.startsWith('ja')) return 'ja'
    if (language.startsWith('en')) return 'en'
  }

  return 'en'
}

const locale = ref<Locale>(detectLocale())
const messages = computed(() => locales[locale.value])

function applyLocale(next: Locale) {
  document.documentElement.lang = next
  document.title = `${locales[next].hero.title} — satori-5423`
}

export function initLocale() {
  applyLocale(locale.value)
}

export function useI18n() {
  function setLocale(next: Locale) {
    locale.value = next
    applyLocale(next)

    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage failures in private browsing modes.
    }
  }

  return {
    locale,
    messages,
    setLocale,
  }
}
