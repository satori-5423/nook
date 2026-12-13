<script setup lang="ts">
import ButterflyMark from './icons/ButterflyMark.vue'
import LavenderSprig from './icons/LavenderSprig.vue'
</script>

<template>
  <div class="backdrop" aria-hidden="true">
    <div class="glow glow-a"></div>
    <div class="glow glow-b"></div>
    <div class="glow glow-c"></div>
    <ButterflyMark class="fly fly-a" />
    <ButterflyMark class="fly fly-b" />
    <LavenderSprig class="sprig" />
  </div>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.62;
  will-change: transform;
}

.glow-a {
  width: 520px;
  height: 520px;
  top: -12%;
  left: -10%;
  background: var(--glow-1);
  animation: drift-a 26s ease-in-out infinite;
}

.glow-b {
  width: 470px;
  height: 470px;
  top: 18%;
  right: -9%;
  background: var(--glow-2);
  border-radius: 44% 56% 62% 38% / 48% 42% 58% 52%;
  animation: drift-b 31s ease-in-out infinite;
}

.glow-c {
  width: 620px;
  height: 620px;
  bottom: -28%;
  left: 34%;
  background: var(--glow-3);
  border-radius: 52% 48% 43% 57% / 45% 58% 42% 55%;
  animation: drift-c 35s ease-in-out infinite;
}

.fly {
  position: absolute;
  width: 38px;
  height: 38px;
  color: var(--accent);
  opacity: 0.18;
  animation: float 19s ease-in-out infinite;
}

.fly-a {
  top: 23%;
  right: 12%;
}

.fly-b {
  bottom: 18%;
  left: 8%;
  width: 28px;
  height: 28px;
  animation-delay: -6s;
}

.sprig {
  position: absolute;
  top: 54%;
  right: 6%;
  width: 44px;
  height: 128px;
  color: var(--accent);
  opacity: 0.16;
  transform: rotate(14deg);
  animation: float 23s ease-in-out infinite;
  animation-delay: -10s;
}

@keyframes drift-a {
  0%,
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(40px, 30px, 0) scale(1.06);
  }
}

@keyframes drift-b {
  0%,
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(-34px, 42px, 0) scale(1.04);
  }
}

@keyframes drift-c {
  0%,
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(28px, -36px, 0) scale(1.05);
  }
}

@keyframes float {
  0%,
  100% {
    transform: translate3d(0, 0, 0) rotate(0deg);
  }
  50% {
    transform: translate3d(0, -18px, 0) rotate(6deg);
  }
}

@media (max-width: 700px) {
  .glow {
    filter: blur(60px);
  }

  .sprig {
    display: none;
  }

  .fly-a {
    right: 6%;
  }
}
</style>
