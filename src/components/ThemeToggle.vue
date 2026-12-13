<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { useTheme } from '@/composables/useTheme'
import UiIcon from './icons/UiIcon.vue'

const { messages } = useI18n()
const { preference, cycleTheme } = useTheme()

const label = computed(() => messages.value.theme[preference.value])

const icon = computed(() => {
  if (preference.value === 'system') return 'monitor'
  return preference.value === 'light' ? 'sun' : 'moon'
})
</script>

<template>
  <button type="button" class="theme-toggle" :aria-label="label" :title="label" @click="cycleTheme">
    <UiIcon :name="icon" class="theme-icon" />
    <span class="theme-label">{{ label }}</span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-pill);
  background: var(--tag-bg);
  color: var(--text-soft);
  font-size: 0.76rem;
  font-weight: 600;
  transition:
    background 0.2s var(--ease-soft),
    color 0.2s var(--ease-soft),
    border-color 0.2s var(--ease-soft);
}

.theme-toggle:hover {
  background: var(--surface-solid);
  border-color: var(--border-strong);
  color: var(--heading);
}

.theme-icon {
  width: 15px;
  height: 15px;
}

@media (max-width: 560px) {
  .theme-toggle {
    width: 34px;
    padding: 0;
    justify-content: center;
  }

  .theme-label {
    display: none;
  }
}
</style>
