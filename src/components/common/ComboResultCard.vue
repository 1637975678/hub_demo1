<template>
  <article class="combo-card group">
    <div class="flex items-start justify-between gap-4 mb-4">
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-12 h-12 bg-cover bg-center border border-outline-variant slanted shrink-0" :style="{ backgroundImage: `url(${combo.characterAvatar})` }"></div>
        <div class="min-w-0">
          <h2 class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase truncate">{{ combo.characterName }}</h2>
          <p class="font-label-mono text-label-mono text-outline">STARTER {{ combo.starter }}</p>
        </div>
      </div>
      <span :class="['font-label-mono text-xs px-3 py-1 slanted shrink-0', typeTagColor(combo.type)]">{{ typeLabel(combo.type) }}</span>
    </div>

    <div class="combo-route mb-5">
      <template v-for="(move, i) in combo.route.split(' > ')" :key="`${combo.id}-${i}`">
        <span v-if="i > 0" class="material-symbols-outlined text-tertiary-container text-sm">chevron_right</span>
        <span :class="['route-chip', { accent: move.includes('DR') || move.includes('绿冲') }]">{{ move }}</span>
      </template>
    </div>

    <div class="grid grid-cols-4 gap-3 border-t border-surface-variant pt-4">
      <div>
        <span class="metric-label">DMG</span>
        <strong class="metric-value text-primary">{{ combo.damage }}</strong>
      </div>
      <div>
        <span class="metric-label">DRIVE</span>
        <strong class="metric-value text-tertiary-container">{{ combo.driveCost }}</strong>
      </div>
      <div>
        <span class="metric-label">SA</span>
        <strong class="metric-value text-secondary">{{ combo.saCost }}</strong>
      </div>
      <div>
        <span class="metric-label">难度</span>
        <strong class="metric-value text-on-surface">{{ combo.difficulty }}</strong>
      </div>
    </div>
  </article>
</template>

<script setup>
import { typeTagColor } from '@/js/utils/helpers'

defineProps({ combo: { type: Object, required: true } })

function typeLabel(t) {
  const map = { optimal: '最优', 'high-damage': '高伤', meterless: '无消耗', corner: '角落' }
  return map[t] || t
}
</script>

<style scoped>
.combo-card {
  height: 100%;
  background: #1e2024;
  border: 1px solid rgba(160,80,240,0.18);
  padding: 24px;
  position: relative;
  overflow: hidden;
  transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
}
.combo-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at top right, rgba(160,80,240,0.12), transparent 55%);
  opacity: 0;
  transition: opacity 0.25s;
  pointer-events: none;
}
.combo-card:hover {
  border-color: rgba(200,140,255,0.48);
  transform: translateY(-2px);
  box-shadow: 0 0 26px rgba(100,40,180,0.18);
}
.combo-card:hover::after { opacity: 1; }

.combo-route {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.route-chip {
  border: 1px solid #4a3a60;
  background: #111318;
  color: #e2e2e8;
  font-family: 'JetBrains Mono';
  font-size: 14px;
  padding: 7px 10px;
}
.route-chip.accent {
  border-color: #8040c0;
  color: #f0e0ff;
  background: rgba(128,64,192,0.22);
}
.metric-label {
  display: block;
  font-family: 'JetBrains Mono';
  font-size: 10px;
  color: #7a6a90;
  margin-bottom: 4px;
}
.metric-value {
  font-family: Anybody;
  font-size: 24px;
  font-style: italic;
  line-height: 1;
}
</style>
