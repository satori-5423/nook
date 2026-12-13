<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from '@/composables/useI18n'
import type { WeatherCategory } from '@/locales/types'
import UiIcon from './icons/UiIcon.vue'

type WeatherIconName = 'sun' | 'cloud-sun' | 'cloud' | 'fog' | 'rain' | 'snow' | 'storm'

interface IpInfoResponse {
  city?: string
  loc?: string
  timezone?: string
}

interface IpApiResponse {
  city?: string
  latitude?: number
  longitude?: number
  timezone?: string
}

interface IpWhoResponse {
  success?: boolean
  city?: string
  latitude?: number
  longitude?: number
  timezone?: { id?: string }
}

interface OpenMeteoResponse {
  current?: {
    temperature_2m?: number
    weather_code?: number
  }
}

interface LocationInfo {
  city: string
  latitude: number
  longitude: number
  timezone?: string
}

interface WeatherInfo {
  temperature: number
  category: WeatherCategory
}

interface CachedStatus {
  savedAt: number
  city: string
  timezone: string
  weather: WeatherInfo
}

const CACHE_KEY = 'satori-live-status-v1'
const CACHE_TTL = 30 * 60 * 1000

const { locale, messages } = useI18n()

const now = ref(new Date())
const city = ref('')
const timezone = ref(Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC')
const weather = ref<WeatherInfo | null>(null)
const weatherLoading = ref(true)

const timeText = computed(() => {
  const options: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }

  try {
    return new Intl.DateTimeFormat(locale.value, {
      ...options,
      timeZone: timezone.value,
    }).format(now.value)
  } catch {
    return new Intl.DateTimeFormat(locale.value, options).format(now.value)
  }
})

function mapWeather(code: number): WeatherCategory {
  if (code === 0) return 'clear'
  if (code === 1 || code === 2) return 'partly'
  if (code === 3) return 'cloudy'
  if (code === 45 || code === 48) return 'fog'
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain'
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow'
  if (code >= 95) return 'storm'
  return 'cloudy'
}

const weatherIcon = computed<WeatherIconName>(() => {
  switch (weather.value?.category) {
    case 'clear':
      return 'sun'
    case 'partly':
      return 'cloud-sun'
    case 'fog':
      return 'fog'
    case 'rain':
      return 'rain'
    case 'snow':
      return 'snow'
    case 'storm':
      return 'storm'
    default:
      return 'cloud'
  }
})

const weatherLabel = computed(() => messages.value.weather[weather.value?.category ?? 'cloudy'])

function readCache(): CachedStatus | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null

    const data = JSON.parse(raw) as CachedStatus
    if (typeof data.savedAt !== 'number' || Date.now() - data.savedAt > CACHE_TTL) {
      return null
    }

    return data
  } catch {
    return null
  }
}

function writeCache() {
  if (!weather.value) return

  try {
    const data: CachedStatus = {
      savedAt: Date.now(),
      city: city.value,
      timezone: timezone.value,
      weather: weather.value,
    }
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch {
    // Ignore storage failures in private browsing modes.
  }
}

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    signal,
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }

  return (await response.json()) as T
}

async function fetchLocation(signal: AbortSignal): Promise<LocationInfo | null> {
  try {
    const data = await getJson<IpInfoResponse>('https://ipinfo.io/json', signal)
    const [latitudeRaw, longitudeRaw] = (data.loc ?? '').split(',')
    const latitude = Number(latitudeRaw)
    const longitude = Number(longitudeRaw)

    if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
      return {
        city: data.city ?? '',
        latitude,
        longitude,
        timezone: data.timezone,
      }
    }
  } catch {
    // Try the next provider.
  }

  try {
    const data = await getJson<IpApiResponse>('https://ipapi.co/json/', signal)
    const latitude = Number(data.latitude)
    const longitude = Number(data.longitude)

    if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
      return {
        city: data.city ?? '',
        latitude,
        longitude,
        timezone: data.timezone,
      }
    }
  } catch {
    // Try the next provider.
  }

  try {
    const data = await getJson<IpWhoResponse>('https://ipwho.is/', signal)
    const latitude = Number(data.latitude)
    const longitude = Number(data.longitude)

    if (data.success && Number.isFinite(latitude) && Number.isFinite(longitude)) {
      return {
        city: data.city ?? '',
        latitude,
        longitude,
        timezone: data.timezone?.id,
      }
    }
  } catch {
    // Give up; the browser timezone still works.
  }

  return null
}

let timer: number | undefined
let controller: AbortController | null = null

async function loadLocationAndWeather() {
  const cached = readCache()

  if (cached) {
    city.value = cached.city
    timezone.value = cached.timezone
    weather.value = cached.weather
    weatherLoading.value = false
    return
  }

  controller?.abort()
  const currentController = new AbortController()
  controller = currentController
  const timeout = window.setTimeout(() => currentController.abort(), 7000)

  try {
    const location = await fetchLocation(currentController.signal)
    if (!location) return

    if (location.city) city.value = location.city
    if (location.timezone) timezone.value = location.timezone

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code&timezone=auto`,
      {
        signal: currentController.signal,
        headers: { Accept: 'application/json' },
      },
    )

    if (!weatherResponse.ok) throw new Error(`HTTP ${weatherResponse.status}`)

    const data = (await weatherResponse.json()) as OpenMeteoResponse
    const temperature = Math.round(Number(data.current?.temperature_2m))
    const code = Number(data.current?.weather_code)

    if (Number.isFinite(temperature) && Number.isFinite(code)) {
      weather.value = {
        temperature,
        category: mapWeather(code),
      }
      writeCache()
    }
  } catch {
    // Keep the browser timezone; hide weather when the request fails.
  } finally {
    window.clearTimeout(timeout)
    weatherLoading.value = false
  }
}

onMounted(() => {
  timer = window.setInterval(() => {
    now.value = new Date()
  }, 1000)

  void loadLocationAndWeather()
})

onUnmounted(() => {
  if (timer) window.clearInterval(timer)
  controller?.abort()
})
</script>

<template>
  <div class="live-status">
    <span class="status-item">
      <UiIcon name="clock" />
      <span class="status-text">
        <span v-if="city" class="status-city">{{ city }}</span>
        <span v-if="city" class="status-sep">·</span>
        <time class="status-time">{{ timeText }}</time>
      </span>
    </span>

    <template v-if="weather">
      <span class="status-divider" aria-hidden="true"></span>
      <span
        class="status-item"
        :aria-label="`${weather.temperature}°C ${weatherLabel}`"
        :title="weatherLabel"
      >
        <UiIcon :name="weatherIcon" />
        <span>{{ weather.temperature }}°C</span>
        <span class="weather-label">{{ weatherLabel }}</span>
      </span>
    </template>

    <template v-else-if="weatherLoading">
      <span class="status-divider" aria-hidden="true"></span>
      <span class="status-item weather-loading" aria-hidden="true">
        <span class="weather-skeleton"></span>
      </span>
    </template>
  </div>
</template>

<style scoped>
.live-status {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 14px;
  color: var(--accent-strong);
  font-size: 1.04rem;
  font-weight: 600;
}

.status-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.status-item svg {
  width: 18px;
  height: 18px;
  color: var(--accent-strong);
  flex: 0 0 auto;
}

.status-text {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.status-city {
  max-width: 9em;
  overflow: hidden;
  color: inherit;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.status-sep {
  opacity: 0.45;
}

.status-time {
  font-variant-numeric: tabular-nums;
}

.status-divider {
  width: 1px;
  height: 14px;
  background: var(--border-strong);
}

.weather-label {
  opacity: 0.88;
}

.weather-skeleton {
  display: inline-block;
  width: 56px;
  height: 10px;
  border-radius: var(--radius-pill);
  background: linear-gradient(
    90deg,
    var(--tag-bg) 25%,
    var(--surface-solid) 50%,
    var(--tag-bg) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.4s ease-in-out infinite;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@media (max-width: 480px) {
  .live-status {
    gap: 8px;
    font-size: 1rem;
  }

  .weather-label {
    display: none;
  }
}
</style>
