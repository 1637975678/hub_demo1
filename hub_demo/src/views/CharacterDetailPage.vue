<template>
  <div v-if="character">
    <!-- Hero -->
    <section class="relative bg-surface-container-low border-2 border-tertiary-container clip-chamfer p-8 md:p-12 overflow-hidden mb-12">
      <div class="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-tertiary-container/10 to-transparent -skew-x-[15deg]"></div>
      <div class="relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start">
        <div class="relative shrink-0">
          <div class="w-40 h-40 md:w-48 md:h-48 border-4 border-primary-container overflow-hidden clip-chamfer-reverse glow-y">
            <img :src="character.avatar" class="w-full h-full object-cover" />
            <div class="absolute bottom-0 right-0 bg-surface-dim px-3 py-1 border-t-2 border-l-2 border-tertiary-container">
              <span class="font-headline-lg text-headline-lg-mobile text-tertiary-container italic">MASTER</span>
            </div>
          </div>
        </div>
        <div class="flex-grow flex flex-col items-center md:items-start text-center md:text-left gap-4">
          <div>
            <h1 class="font-headline-xl text-headline-xl text-primary italic uppercase tracking-tighter">{{ character.name }}</h1>
            <p class="font-label-mono text-label-mono text-outline-variant">{{ character.nameJa }}</p>
          </div>
          <div class="flex flex-wrap gap-3">
            <span class="bg-surface-dim text-tertiary-container font-label-mono text-label-mono px-3 py-1 border border-tertiary-container slanted">MAIN: {{ character.name }}</span>
            <span class="bg-surface-dim text-primary-container font-label-mono text-label-mono px-3 py-1 border border-primary-container slanted">{{ character.difficulty }}</span>
            <span class="bg-surface-dim text-secondary font-label-mono text-label-mono px-3 py-1 border border-secondary slanted">TIER: {{ character.tier }}</span>
          </div>
          <p class="font-body-md text-body-md text-on-surface max-w-2xl mt-2">{{ character.description }}</p>
        </div>
      </div>
    </section>

    <!-- Stats & Badges -->
    <section class="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-12">
      <div class="col-span-1 md:col-span-8 bg-surface-container border border-surface-variant p-6 relative overflow-hidden">
        <div class="absolute top-0 left-0 bg-secondary-container px-6 py-2 clip-chamfer-reverse -translate-x-2 -translate-y-1">
          <h2 class="font-headline-lg text-headline-lg-mobile text-on-secondary-container italic uppercase">{{ $t('detail.stats') }}</h2>
        </div>
        <div class="mt-12 space-y-5">
          <div>
            <div class="flex justify-between text-label-mono font-label-mono mb-2">
              <span class="text-on-surface">{{ $t('detail.drive') }}</span>
              <span class="text-tertiary-container">{{ character.stats.driveEfficiency }}%</span>
            </div>
            <div class="w-full bg-surface-dim h-4 slanted overflow-hidden border border-surface-variant">
              <div class="bg-gradient-to-r from-tertiary-container/50 to-tertiary-container h-full shadow-[0_0_10px_rgba(140,60,220,0.5)]" :style="{ width: character.stats.driveEfficiency + '%' }"></div>
            </div>
          </div>
          <div>
            <div class="flex justify-between text-label-mono font-label-mono mb-2">
              <span class="text-on-surface">{{ $t('detail.parry') }}</span>
              <span class="text-secondary">{{ character.stats.parryRate }}%</span>
            </div>
            <div class="w-full bg-surface-dim h-4 slanted overflow-hidden border border-surface-variant">
              <div class="bg-gradient-to-r from-secondary/50 to-secondary h-full shadow-[0_0_10px_rgba(180,120,240,0.5)]" :style="{ width: character.stats.parryRate + '%' }"></div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-span-1 md:col-span-4 bg-surface-container border border-surface-variant p-6 relative overflow-hidden">
        <div class="absolute top-0 right-0 bg-primary-container px-6 py-2 slanted translate-x-2 -translate-y-1">
          <h2 class="font-headline-lg text-headline-lg-mobile text-on-primary-container italic uppercase">{{ $t('detail.badges') }}</h2>
        </div>
        <div class="mt-12 grid grid-cols-3 gap-4">
          <div v-for="b in character.badges" :key="b" class="aspect-square bg-surface-dim border border-outline-variant flex items-center justify-center hover:border-primary-container transition-colors cursor-pointer slanted">
            <span class="material-symbols-outlined text-primary-container text-4xl hover:scale-110 transition-transform glow-y">{{ b }}</span>
          </div>
          <div v-for="i in (6 - character.badges.length)" :key="'e'+i" class="aspect-square bg-surface-dim/50 border border-surface-variant flex items-center justify-center slanted"></div>
        </div>
      </div>
    </section>

    <!-- Frame Data Table -->
    <section class="mb-12">
      <div class="border-b-2 border-surface-variant pb-4 mb-6 slanted">
        <h2 class="font-headline-lg text-headline-lg text-primary italic uppercase un-slant">{{ $t('detail.frames') }}</h2>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left font-label-mono text-label-mono">
          <thead>
            <tr class="border-b-2 border-surface-variant text-outline uppercase text-xs tracking-wider">
              <th class="py-3 px-4">{{ $t('detail.move') }}</th>
              <th class="py-3 px-4">{{ $t('detail.startup') }}</th>
              <th class="py-3 px-4">{{ $t('detail.active') }}</th>
              <th class="py-3 px-4">{{ $t('detail.recovery') }}</th>
              <th class="py-3 px-4">{{ $t('detail.onBlock') }}</th>
              <th class="py-3 px-4">{{ $t('detail.onHit') }}</th>
              <th class="py-3 px-4">{{ $t('detail.damage') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="f in character.frames" :key="f.move" class="border-b border-surface-variant/50 hover:bg-surface-container transition-colors">
              <td class="py-3 px-4 text-primary font-bold">{{ f.move }}</td>
              <td class="py-3 px-4">{{ f.startup }}f</td>
              <td class="py-3 px-4">{{ f.active }}f</td>
              <td class="py-3 px-4">{{ f.recovery }}f</td>
              <td :class="['py-3 px-4 font-bold', f.onBlock < -5 ? 'text-error' : f.onBlock >= 0 ? 'text-tertiary-container' : 'text-on-surface']">{{ f.onBlock > 0 ? '+' : '' }}{{ f.onBlock }}</td>
              <td :class="['py-3 px-4 font-bold', f.onHit > 2 ? 'text-tertiary-container' : 'text-on-surface']">{{ f.onHit > 0 ? '+' : '' }}{{ f.onHit }}</td>
              <td class="py-3 px-4">{{ f.damage }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Combos -->
    <section>
      <div class="border-b-2 border-surface-variant pb-4 mb-6 slanted">
        <h2 class="font-headline-lg text-headline-lg text-primary italic uppercase un-slant">{{ $t('detail.combos') }}</h2>
      </div>
      <div class="space-y-4">
        <ComboItem v-for="c in character.combos" :key="c.id" :combo="c" />
      </div>
    </section>
  </div>
  <div v-else class="text-center py-20">
    <span class="material-symbols-outlined text-6xl text-outline-variant mb-4">person_off</span>
    <p class="font-headline-lg text-headline-lg text-outline">{{ $t('chars.notFound') }}</p>
    <router-link to="/characters" class="font-label-mono text-label-mono text-tertiary-container hover:underline mt-4 inline-block">{{ $t('chars.back') }}</router-link>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCharacterStore } from '@/js/stores/characters'
import ComboItem from '@/components/common/ComboItem.vue'
import { useI18nStore } from '@/js/stores/i18n'

const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }

const route = useRoute()
const store = useCharacterStore()
const character = computed(() => store.findById(route.params.id))
</script>
