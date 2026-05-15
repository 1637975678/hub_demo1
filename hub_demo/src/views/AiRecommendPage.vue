<template>
  <div class="flex flex-col md:flex-row gap-gutter">
    <!-- 左侧参数 -->
    <section class="w-full md:w-1/3 flex flex-col gap-6">
      <div class="bg-surface-container-highest border-l-4 border-tertiary-container p-6">
        <h1 class="font-headline-lg text-headline-lg italic font-black text-primary uppercase mb-6 glow-y">{{ $t('ai.title') }}</h1>

        <!-- 角色选择 -->
        <div class="mb-6">
          <label class="font-label-mono text-label-mono text-on-surface-variant block mb-2 uppercase">{{ $t('ai.fighter') }}</label>
          <div class="custom-select" :class="{ open: selectOpen }">
            <button @click="selectOpen = !selectOpen" @blur="closeSelectLater" type="button" class="w-full bg-surface border-2 border-surface-variant text-primary font-body-md py-3 px-4 flex justify-between items-center transition-all cursor-pointer"
              :class="{ 'border-tertiary-container shadow-[0_0_12px_rgba(140,60,220,0.3)]': selectOpen }">
              <span>{{ fighter }}</span>
              <span class="material-symbols-outlined text-tertiary-container transition-transform duration-2" :class="{ 'rotate-180': selectOpen }">arrow_drop_down</span>
            </button>
            <div class="select-dropdown">
              <button v-for="c in store.characters" :key="c.id"
                @mousedown.prevent="selectFighter(c.name)"
                class="w-full text-left px-4 py-3 font-body-md transition-colors"
                :class="c.name === fighter ? 'bg-tertiary-container/20 text-primary-container' : 'text-on-surface hover:bg-surface-container-high hover:text-primary'">
                <span class="font-bold">{{ c.name }}</span>
                <span class="text-xs text-on-surface-variant ml-2">{{ c.nameJa }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- 起手式 -->
        <div class="mb-8">
          <label class="font-label-mono text-label-mono text-on-surface-variant block mb-2 uppercase">{{ $t('ai.starter') }}</label>
          <input v-model="starter" type="text" class="w-full bg-surface border-2 border-surface-variant text-primary font-body-md py-3 px-4 focus:outline-none focus:border-tertiary-container transition-all uppercase" placeholder="例如: 2MK" />
          <div class="flex flex-wrap gap-2 mt-3">
            <button v-for="s in COMBO_STARTERS" :key="s" @click="starter = s" class="font-label-mono text-xs bg-surface-container py-1.5 px-4 border border-outline-variant hover:border-tertiary-container hover:text-tertiary-container transition-colors">{{ s }}</button>
          </div>
        </div>

        <button @click="generate" :disabled="loading" class="w-full bg-primary-container text-on-primary-container font-headline-lg italic font-black uppercase py-4 hover:bg-primary hover:text-on-primary transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(160,80,240,0.4),0_0_6px_rgba(180,120,240,0.5)] hover:shadow-[0_0_32px_rgba(160,80,240,0.6),0_0_10px_rgba(200,140,255,0.6)]">
          {{ loading ? $t('ai.analyzing') : $t('ai.generate') }}
        </button>
      </div>

      <div class="bg-surface/50 border border-surface-variant p-4 text-on-surface-variant font-label-mono text-xs flex items-start gap-3">
        <span class="material-symbols-outlined text-tertiary-container mt-0.5">info</span>
        <p>{{ $t('ai.info') }}</p>
      </div>
    </section>

    <!-- 右侧结果 -->
    <section class="w-full md:w-2/3 flex flex-col gap-6">
      <template v-if="result">
        <!-- 路线 A -->
        <div class="bg-surface border-2 border-tertiary-container">
          <div class="bg-tertiary-container text-on-tertiary-container font-display-lg text-body-md italic font-bold uppercase py-3 px-6">
            {{ $t('ai.routeA') }} // {{ result.routeA.label }}
          </div>
          <div class="p-6">
            <div class="flex items-center flex-wrap gap-y-3 gap-x-2 mb-6">
              <template v-for="(move, i) in result.routeA.moves" :key="i">
                <span v-if="i > 0" class="material-symbols-outlined text-tertiary-container">chevron_right</span>
                <span :class="['px-4 py-2 font-label-mono text-lg font-bold', move.includes('绿冲') ? 'bg-secondary-container/20 border border-secondary-container text-secondary-fixed' : 'bg-surface-container-high border border-outline-variant text-primary']">{{ move }}</span>
              </template>
            </div>
            <div class="grid grid-cols-3 gap-4 border-t border-surface-variant pt-5">
              <div>
                <span class="font-label-mono text-xs text-on-surface-variant uppercase block mb-1">{{ $t('ai.damage') }}</span>
                <span class="font-headline-lg text-4xl font-black text-primary">{{ result.routeA.damage }}</span>
              </div>
              <div>
                <span class="font-label-mono text-xs text-on-surface-variant uppercase block mb-1">{{ $t('ai.drive') }}</span>
                <div class="flex gap-1 mt-2">
                  <div v-for="i in 4" :key="i" :class="['h-3 w-10', i <= result.routeA.driveCost ? 'bg-tertiary-container' : 'bg-surface-variant']"></div>
                </div>
              </div>
              <div>
                <span class="font-label-mono text-xs text-on-surface-variant uppercase block mb-1">{{ $t('ai.difficulty') }}</span>
                <span class="font-headline-lg text-2xl font-bold text-primary-container">{{ result.routeA.difficulty }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 路线 B -->
        <div class="bg-surface border-2 border-surface-variant opacity-80 hover:opacity-100 transition-opacity">
          <div class="bg-surface-variant text-on-surface font-display-lg text-body-md italic font-bold uppercase py-3 px-6">
            {{ $t('ai.routeB') }} // {{ result.routeB.label }}
          </div>
          <div class="p-6">
            <div class="flex items-center flex-wrap gap-y-3 gap-x-2 mb-6">
              <template v-for="(move, i) in result.routeB.moves" :key="i">
                <span v-if="i > 0" class="material-symbols-outlined text-surface-variant">chevron_right</span>
                <span class="bg-surface-container-high border border-outline-variant px-4 py-2 font-label-mono text-primary font-bold text-lg">{{ move }}</span>
              </template>
            </div>
            <div class="grid grid-cols-3 gap-4 border-t border-surface-variant pt-5">
              <div>
                <span class="font-label-mono text-xs text-on-surface-variant uppercase block mb-1">{{ $t('ai.damage') }}</span>
                <span class="font-headline-lg text-3xl font-black text-on-surface">{{ result.routeB.damage }}</span>
              </div>
              <div>
                <span class="font-label-mono text-xs text-on-surface-variant uppercase block mb-1">{{ $t('ai.drive') }}</span>
                <span class="font-headline-lg text-2xl font-bold text-outline">{{ result.routeB.driveCost }}{{ $t('ai.bars') }}</span>
              </div>
              <div>
                <span class="font-label-mono text-xs text-on-surface-variant uppercase block mb-1">{{ $t('ai.difficulty') }}</span>
                <span class="font-headline-lg text-2xl font-bold text-primary">{{ result.routeB.difficulty }}</span>
              </div>
            </div>
          </div>
        </div>
      </template>

      <div v-else class="flex items-center justify-center min-h-[300px]">
        <p class="font-headline-lg text-headline-lg-mobile text-outline italic text-center">{{ $t('ai.empty') }}</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCharacterStore } from '@/js/stores/characters'
import { useI18nStore } from '@/js/stores/i18n'
import { api } from '@/js/api'
import { COMBO_STARTERS } from '@/js/utils/constants'

const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }
const store = useCharacterStore()
const fighter = ref('RYU')
const starter = ref('2MK')
const loading = ref(false)
const result = ref(null)
const selectOpen = ref(false)

function selectFighter(name) {
  fighter.value = name
  selectOpen.value = false
}
function closeSelectLater() {
  setTimeout(() => { selectOpen.value = false }, 150)
}

async function generate() {
  loading.value = true
  result.value = null
  result.value = await api.getAiRecommend(fighter.value, starter.value)
  loading.value = false
}
</script>

<style scoped>
.custom-select { position: relative; }

.select-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 20;
  background: #1a1c20;
  border: 1px solid rgba(160, 80, 240, 0.3);
  border-top: none;
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: max-height 0.3s ease, opacity 0.25s ease, border-color 0.3s;
}
.custom-select.open .select-dropdown {
  max-height: 300px;
  opacity: 1;
  border-color: rgba(160, 80, 240, 0.5);
  box-shadow: 0 8px 24px rgba(80, 20, 160, 0.3);
}

.select-dropdown button:not(:last-child) {
  border-bottom: 1px solid rgba(255,255,255,0.04);
}
</style>
