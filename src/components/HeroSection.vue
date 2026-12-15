<script setup lang="ts">
import { ref } from 'vue'
import bgImage from '@/assets/background.jpg'
import { useI18n } from '@/composables/useI18n'
import { site, type SocialLink } from '@/data/site'
import BrandIcon from './icons/BrandIcon.vue'
import ButterflyMark from './icons/ButterflyMark.vue'
import LavenderSprig from './icons/LavenderSprig.vue'
import LiveStatus from './LiveStatus.vue'
import QuoteBlock from './QuoteBlock.vue'

const { messages } = useI18n()
const avatarFailed = ref(false)

const heroSocials: SocialLink[] = [
  { icon: 'github', label: 'GitHub', href: site.github },
  ...site.socials,
]
</script>

<template>
  <section id="top" class="hero">
    <div
      class="hero-image"
      :style="{ backgroundImage: `url(${bgImage})` }"
      aria-hidden="true"
    ></div>
    <div class="hero-veil" aria-hidden="true"></div>

    <div class="hero-inner container">
      <div class="hero-card">
        <LavenderSprig class="hero-sprig hero-sprig-left" />
        <LavenderSprig class="hero-sprig hero-sprig-right" />

        <div class="avatar-wrap">
          <img
            v-if="!avatarFailed"
            :src="site.avatar"
            :alt="site.name"
            @error="avatarFailed = true"
          />
          <span v-else class="avatar-fallback">
            <ButterflyMark />
          </span>
          <span class="avatar-butterfly">
            <ButterflyMark />
          </span>
        </div>

        <h1>{{ messages.hero.title }}</h1>
        <p class="hero-greeting">{{ messages.hero.greeting }}</p>
        <p class="hero-tagline tag">{{ messages.hero.tagline }}</p>

        <QuoteBlock />
        <LiveStatus />

        <div class="hero-socials">
          <a
            v-for="social in heroSocials"
            :key="social.label"
            :href="social.href"
            target="_blank"
            rel="noreferrer"
            :aria-label="social.label"
            :title="social.label"
          >
            <BrandIcon :name="social.icon" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 0;
  padding: calc(var(--header-height) + 20px) 0 32px;
  overflow: hidden;
}

.hero-image {
  position: fixed;
  inset: 0;
  background-position: center 38%;
  background-size: cover;
  filter: saturate(0.92) brightness(1.02);
  transform: scale(1.02);
}

.hero-veil {
  position: fixed;
  inset: 0;
  background: linear-gradient(
    180deg,
    var(--hero-veil-1) 0%,
    var(--hero-veil-2) 42%,
    var(--hero-veil-3) 100%
  );
}

.hero-inner {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
}

.hero-card {
  position: relative;
  width: min(720px, 100%);
  padding: clamp(24px, 3.5vw, 40px) clamp(22px, 4.5vw, 48px);
  overflow: hidden;
  border: 1px solid var(--hero-card-border);
  border-radius: var(--radius-xl);
  background: var(--hero-card);
  box-shadow: var(--shadow);
  padding-bottom: 28px;
  text-align: center;
  -webkit-backdrop-filter: blur(26px);
  backdrop-filter: blur(26px);
  animation: hero-rise 0.9s var(--ease-soft) both;
}

.hero-card::before {
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 50% at 50% 0%, rgba(255, 255, 255, 0.32), transparent 70%);
  content: '';
  pointer-events: none;
}

.hero-sprig {
  position: absolute;
  width: 42px;
  height: 120px;
  color: var(--accent);
  opacity: 0.26;
}

.hero-sprig-left {
  bottom: -12px;
  left: 24px;
  transform: rotate(-18deg);
}

.hero-sprig-right {
  top: 34px;
  right: 24px;
  transform: rotate(18deg);
}

.avatar-wrap {
  position: relative;
  width: 104px;
  height: 104px;
  margin: 0 auto 18px;
}

.avatar-wrap img {
  width: 100%;
  height: 100%;
  border: 4px solid rgba(255, 255, 255, 0.72);
  border-radius: 50%;
  box-shadow: 0 12px 30px rgba(112, 86, 140, 0.22);
  object-fit: cover;
}

.avatar-fallback {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  border: 4px solid rgba(255, 255, 255, 0.72);
  border-radius: 50%;
  background: linear-gradient(135deg, var(--glow-1), var(--glow-2));
  box-shadow: 0 12px 30px rgba(112, 86, 140, 0.22);
  color: var(--accent-strong);
}

.avatar-fallback svg {
  width: 46px;
  height: 46px;
}

.avatar-butterfly {
  position: absolute;
  right: -8px;
  bottom: -2px;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: var(--surface-solid);
  box-shadow: var(--shadow-soft);
  color: var(--accent-strong);
}

.avatar-butterfly svg {
  width: 20px;
  height: 20px;
}

.hero h1 {
  background: linear-gradient(
    135deg,
    var(--heading) 10%,
    var(--accent-strong) 58%,
    var(--rose) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: var(--heading);
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.6vw, 2.75rem);
  font-weight: 700;
  line-height: 1.16;
  letter-spacing: 0.04em;
  -webkit-text-fill-color: transparent;
}

.hero-greeting {
  margin-top: 10px;
  color: var(--text);
  font-size: clamp(1.08rem, 2.4vw, 1.25rem);
  font-weight: 600;
}

.hero-tagline {
  margin-top: 10px;
  border-color: var(--border-strong);
  color: var(--accent-strong);
  font-size: 0.98rem;
}

.hero-socials {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 18px;
  padding-top: 28px;
  border-top: 1px solid var(--border);
}

.hero-socials a {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--tag-border);
  border-radius: 50%;
  background: var(--tag-bg);
  color: var(--text-soft);
  transition:
    color 0.25s var(--ease-soft),
    background 0.25s var(--ease-soft),
    transform 0.25s var(--ease-soft),
    box-shadow 0.25s var(--ease-soft);
}

.hero-socials a:hover {
  background: linear-gradient(135deg, var(--accent), var(--rose));
  box-shadow: 0 8px 20px rgba(130, 100, 179, 0.24);
  color: #fff;
  transform: translateY(-3px);
}

.hero-socials svg {
  width: 20px;
  height: 20px;
}

:root[data-theme='dark'] .hero-image {
  filter: brightness(0.62) saturate(0.82);
}

:root[data-theme='dark'] .hero-card::before {
  opacity: 0.35;
}

@keyframes hero-rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (max-width: 700px) {
  .hero {
    padding-top: calc(var(--header-height) + 20px);
  }
}

@media (max-width: 560px) {
  .hero-card {
    padding: 26px 18px 28px;
  }

  .hero-sprig {
    display: none;
  }
}

@media (max-width: 480px) {
  .hero-socials {
    gap: 9px;
  }

  .hero-socials a {
    width: 42px;
    height: 42px;
  }

  .hero-socials svg {
    width: 19px;
    height: 19px;
  }
}

@media (max-height: 700px) {
  .hero {
    align-items: flex-start;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }

  .hero-card {
    margin-block: auto;
  }
}
</style>
