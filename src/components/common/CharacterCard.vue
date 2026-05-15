<template>
  <router-link :to="`/characters/${character.id}`" class="spray-card group relative block aspect-[3/4] bg-surface-container-highest border-2 border-transparent hover:border-tertiary-container transition-colors duration-300 overflow-hidden">
    <div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" :style="{ backgroundImage: `url(${character.image})` }">
      <div class="absolute inset-0 bg-gradient-to-t from-surface-lowest/90 via-surface/40 to-transparent"></div>
    </div>
    <div class="spray-glow"></div>
    <div class="absolute top-4 right-4 flex flex-col gap-2">
      <span :class="['font-label-mono text-label-mono px-2 py-1 slanted font-bold glow-y', tierBadgeColor(character.tier)]">{{ character.tier }} TIER</span>
    </div>
    <div class="absolute bottom-0 left-0 w-full p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
      <div class="bg-surface-dim/80 backdrop-blur-sm p-4 border-l-4 border-tertiary-container slanted">
        <div class="un-slant">
          <h2 class="font-headline-lg text-headline-lg text-primary italic uppercase m-0 leading-none">{{ character.name }}</h2>
          <p class="font-label-mono text-label-mono text-tertiary-container mt-1">{{ character.difficulty }}</p>
          <div class="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
            <span class="font-label-mono text-label-mono text-on-surface-variant text-xs">{{ $t('chars.ease') }}</span>
            <div class="flex gap-1">
              <div v-for="i in 5" :key="i" :class="['w-4 h-1 slanted', i <= character.easeRating ? 'bg-primary-container' : 'bg-surface-variant']"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </router-link>
</template>

<script setup>
import { tierBadgeColor } from '@/js/utils/helpers'
import { useI18nStore } from '@/js/stores/i18n'
const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }
defineProps({ character: Object })
</script>

<style scoped>
.spray-card {
  animation: sprayIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
  clip-path: polygon(0 2%, 98% 0, 100% 98%, 2% 100%);
}

.spray-glow {
  position: absolute;
  inset: -40%;
  background: radial-gradient(circle at 50% 50%, rgba(160, 80, 240, 0.2), transparent 60%);
  opacity: 0;
  transition: opacity 0.5s;
  mix-blend-mode: overlay;
  pointer-events: none;
  z-index: 1;
}
.spray-card:hover .spray-glow { opacity: 1; }

@keyframes sprayIn {
  0%   { opacity: 0; transform: scale(0.85) translateY(36px); filter: blur(8px); }
  60%  { filter: blur(0); }
  100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
}
</style>
