<template>
  <router-link :to="`/combos/${combo.id}`" :class="['bg-surface-container border border-surface-variant p-4 flex flex-col gap-2 hover:border-tertiary-container/50 transition-colors cursor-pointer group', { 'border-tertiary-container shadow-[0_0_15px_rgba(140,60,220,0.1)]': highlight }]">
    <div class="flex justify-between items-start">
      <div>
        <h4 class="font-body-lg text-body-lg text-primary font-bold">{{ combo.route }}</h4>
        <div class="font-label-mono text-label-mono text-outline flex items-center gap-2 mt-1">
          <template v-for="(m, i) in combo.route.split(' > ')" :key="i">
            <span v-if="i > 0" class="material-symbols-outlined text-sm text-tertiary-container">chevron_right</span>
            <span :class="{ 'text-tertiary-container font-bold': m.includes('DR') || m.includes('绿冲') }">{{ m }}</span>
          </template>
        </div>
      </div>
      <span :class="['font-label-mono text-label-mono px-2 py-0.5 text-xs slanted', typeTagColor(combo.type)]">{{ typeLabel(combo.type) }}</span>
    </div>
    <div class="flex gap-6 mt-2 text-xs font-label-mono">
      <span class="text-primary-container">{{ combo.damage }} DMG</span>
      <span class="text-tertiary-container">{{ combo.driveCost }} Drive</span>
      <span class="text-outline">{{ combo.difficulty }}</span>
      <span v-if="combo.cornerOnly" class="text-secondary">{{ $t('common.corner') }}</span>
    </div>
    <div class="text-tertiary-container font-label-mono text-label-mono text-xs mt-2 opacity-0 group-hover:opacity-100 transition-opacity">{{ $t('common.viewDetails') }}</div>
  </router-link>
</template>

<script setup>
import { typeTagColor } from '@/js/utils/helpers'
import { useI18nStore } from '@/js/stores/i18n'
const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }

function typeLabel(t) {
  const map = { optimal: '最优', 'high-damage': '高伤', meterless: '无消耗', corner: '角落' }
  return map[t] || t.toUpperCase()
}
defineProps({ combo: Object, highlight: Boolean })
</script>
