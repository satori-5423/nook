<script setup lang="ts">
import { useI18n } from '@/composables/useI18n'
import { localeOptions } from '@/locales'

const { locale, setLocale } = useI18n()
</script>

<template>
  <div class="language-switcher" role="group" aria-label="Language">
    <button
      v-for="option in localeOptions"
      :key="option.code"
      type="button"
      class="lang-button"
      :class="{ active: locale === option.code }"
      :aria-pressed="locale === option.code"
      :title="option.label"
      @click="setLocale(option.code)"
    >
      {{ option.short }}
    </button>
  </div>
</template>

<style scoped>
.language-switcher {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--border);
  border-radius: var(--radius-pill);
  background: var(--tag-bg);
}

.lang-button {
  min-width: 28px;
  height: 28px;
  padding: 0 7px;
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--text-soft);
  font-size: 0.74rem;
  font-weight: 700;
  line-height: 1;
  transition:
    background 0.2s var(--ease-soft),
    color 0.2s var(--ease-soft),
    box-shadow 0.2s var(--ease-soft);
}

.lang-button:hover {
  background: var(--surface-solid);
  color: var(--heading);
}

.lang-button.active {
  background: linear-gradient(135deg, var(--accent), var(--rose));
  color: #fff;
  box-shadow: 0 4px 12px rgba(130, 100, 179, 0.24);
}
</style>
