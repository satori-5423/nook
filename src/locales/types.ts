export type Locale = 'zh-CN' | 'zh-TW' | 'ja' | 'en'

export type WeatherCategory = 'clear' | 'partly' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm'

export interface Messages {
  hero: {
    title: string
    greeting: string
    tagline: string
  }
  weather: Record<WeatherCategory, string>
  theme: {
    system: string
    light: string
    dark: string
  }
}
