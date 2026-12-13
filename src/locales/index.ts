import en from './en'
import ja from './ja'
import zhCN from './zh-CN'
import zhTW from './zh-TW'
import type { Locale, Messages } from './types'

export const locales: Record<Locale, Messages> = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  ja,
  en,
}

export const localeOptions: Array<{ code: Locale; short: string; label: string }> = [
  { code: 'zh-CN', short: '简', label: '简体中文' },
  { code: 'zh-TW', short: '繁', label: '繁體中文' },
  { code: 'ja', short: '日', label: '日本語' },
  { code: 'en', short: 'EN', label: 'English' },
]

export function isLocale(value: string): value is Locale {
  return value === 'zh-CN' || value === 'zh-TW' || value === 'ja' || value === 'en'
}

export type { Locale, Messages }
