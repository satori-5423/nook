<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { quotes } from '@/data/quotes'

const ROTATE_INTERVAL = 8000

const { locale } = useI18n()
const pool = computed(() => quotes[locale.value])
const index = ref(Math.floor(Math.random() * quotes[locale.value].length))

const quote = computed(() => pool.value[index.value] ?? pool.value[0]!)

let timer: number | undefined

function stop() {
  if (timer) {
    window.clearInterval(timer)
    timer = undefined
  }
}

function start() {
  stop()
  timer = window.setInterval(() => {
    index.value = (index.value + 1) % pool.value.length
  }, ROTATE_INTERVAL)
}

function reset() {
  index.value = Math.floor(Math.random() * pool.value.length)
  start()
}

watch(locale, reset)

onMounted(start)
onUnmounted(stop)
</script>

<template>
  <div class="quote-area">
    <Transition name="quote-swap" mode="out-in" appear>
      <blockquote :key="`${locale}-${index}`" class="quote">
        <p class="quote-text">
          <span
            v-for="(line, lineIndex) in quote.lines"
            :key="lineIndex"
            class="quote-line"
            :style="{ animationDelay: `${lineIndex * 90}ms` }"
          >
            {{ line }}
          </span>
        </p>
        <cite class="quote-source" :style="{ animationDelay: `${quote.lines.length * 90}ms` }">
          — {{ quote.source }}
        </cite>
      </blockquote>
    </Transition>
  </div>
</template>

<style scoped>
.quote-area {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 128px;
  margin-top: 16px;
}

.quote {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  text-align: center;
}

.quote-text {
  margin: 0;
  color: var(--text);
  font-family: 'Noto Serif SC', 'Songti SC', 'STSong', 'Yu Mincho', 'Noto Serif JP', Georgia, serif;
  font-size: 1.16rem;
  line-height: 1.6;
}

.quote-line,
.quote-source {
  opacity: 0;
  animation: quote-line-in 0.55s var(--ease-soft) both;
}

.quote-line {
  display: block;
  white-space: nowrap;
}

.quote-source {
  color: var(--accent-strong);
  font-size: 1.04rem;
  font-style: normal;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.06em;
}

.quote-swap-enter-active,
.quote-swap-leave-active {
  transition: opacity 0.3s var(--ease-soft);
}

.quote-swap-enter-from,
.quote-swap-leave-to {
  opacity: 0;
}

@keyframes quote-line-in {
  from {
    opacity: 0;
    transform: translateY(7px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (max-width: 560px) {
  .quote-area {
    min-height: 124px;
    margin-top: 12px;
  }

  .quote-text {
    font-size: 1.08rem;
  }
}
</style>
