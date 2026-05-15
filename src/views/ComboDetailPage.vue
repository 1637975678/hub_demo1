<template>
  <div v-if="combo" class="max-w-5xl mx-auto">
    <router-link to="/combos" class="font-label-mono text-label-mono text-tertiary-container hover:underline inline-flex items-center gap-1 mb-6">
      <span class="material-symbols-outlined text-sm">arrow_back</span> 返回连招列表
    </router-link>

    <article class="detail-hero mb-8">
      <div class="detail-avatar" :style="{ backgroundImage: `url(${combo.characterAvatar})` }"></div>
      <div class="relative z-10">
        <div class="flex items-center gap-3 mb-4">
          <span :class="['font-label-mono text-xs px-3 py-1 slanted', typeTagColor(combo.type)]">{{ typeLabel(combo.type) }}</span>
          <span v-if="combo.cornerOnly" class="font-label-mono text-xs text-secondary border border-secondary px-3 py-1 slanted">角落限定</span>
        </div>
        <h1 class="font-headline-xl text-headline-xl text-primary italic uppercase mb-2">{{ combo.characterName }} / {{ combo.starter }}</h1>
        <p class="font-body-lg text-on-surface-variant">用于训练模式记录和后端连招详情接口展示的完整路线。</p>
      </div>
    </article>

    <section class="route-panel mb-8">
      <template v-for="(move, i) in combo.route.split(' > ')" :key="i">
        <span v-if="i > 0" class="material-symbols-outlined text-tertiary-container">chevron_right</span>
        <span :class="['big-chip', { accent: move.includes('DR') || move.includes('绿冲') }]">{{ move }}</span>
      </template>
    </section>

    <section class="grid grid-cols-2 lg:grid-cols-4 gap-gutter mb-8">
      <div class="stat-card"><span>伤害</span><strong>{{ combo.damage }}</strong></div>
      <div class="stat-card"><span>Drive 消耗</span><strong>{{ combo.driveCost }}</strong></div>
      <div class="stat-card"><span>SA 消耗</span><strong>{{ combo.saCost }}</strong></div>
      <div class="stat-card"><span>难度</span><strong>{{ combo.difficulty }}</strong></div>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
      <div class="lg:col-span-2 info-panel">
        <h2 class="panel-title">训练要点</h2>
        <ul class="space-y-3 font-body-md text-on-surface-variant">
          <li>从 {{ combo.starter }} 起手确认命中，再进入后续路线。</li>
          <li v-if="combo.driveCost > 0">需要提前确认 Drive 槽余量，避免绿冲后资源不足。</li>
          <li v-if="combo.cornerOnly">该路线依赖角落位置，实战前先判断墙距。</li>
          <li>后端接入后可在此展示 video_url、创建者、更新时间和更多训练备注。</li>
        </ul>
      </div>
      <div class="info-panel">
        <h2 class="panel-title">接口字段</h2>
        <dl class="space-y-3 font-label-mono text-label-mono">
          <div><dt class="text-outline">combo_text</dt><dd class="text-primary">{{ combo.comboText }}</dd></div>
          <div><dt class="text-outline">character_id</dt><dd>{{ combo.characterId }}</dd></div>
          <div><dt class="text-outline">video_url</dt><dd>{{ combo.videoUrl || '待后端返回' }}</dd></div>
        </dl>
      </div>
    </section>
  </div>

  <div v-else class="text-center py-20">
    <span class="material-symbols-outlined text-6xl text-outline-variant mb-4">sports_mma</span>
    <p class="font-headline-lg text-headline-lg text-outline">连招不存在</p>
    <router-link to="/combos" class="font-label-mono text-label-mono text-tertiary-container hover:underline mt-4 inline-block">返回连招列表</router-link>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { typeTagColor } from '@/js/utils/helpers'
import { useComboStore } from '@/js/stores/combos'

const route = useRoute()
const store = useComboStore()
const combo = ref(null)

function typeLabel(t) {
  const map = { optimal: '最优', 'high-damage': '高伤', meterless: '无消耗', corner: '角落' }
  return map[t] || t
}

onMounted(async () => {
  combo.value = await store.findById(route.params.id)
})
</script>

<style scoped>
.detail-hero {
  position: relative;
  min-height: 260px;
  display: flex;
  align-items: end;
  padding: 32px;
  background: linear-gradient(135deg, rgba(128,64,192,0.2), rgba(17,19,24,0.85));
  border: 1px solid rgba(160,80,240,0.28);
  overflow: hidden;
}
.detail-avatar {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0.2;
  filter: grayscale(0.2);
}
.route-panel {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 24px;
  background: #1e2024;
  border: 1px solid rgba(160,80,240,0.18);
}
.big-chip {
  font-family: 'JetBrains Mono';
  font-size: 18px;
  color: #e2e2e8;
  border: 1px solid #4a3a60;
  background: #111318;
  padding: 10px 14px;
}
.big-chip.accent {
  color: #f0e0ff;
  border-color: #8040c0;
  background: rgba(128,64,192,0.22);
}
.stat-card,
.info-panel {
  background: #1e2024;
  border: 1px solid rgba(160,80,240,0.14);
  padding: 22px;
}
.stat-card span {
  display: block;
  font-family: 'JetBrains Mono';
  font-size: 12px;
  color: #7a6a90;
  margin-bottom: 8px;
}
.stat-card strong {
  font-family: Anybody;
  font-size: 36px;
  color: #f0e0ff;
  font-style: italic;
}
.panel-title {
  font-family: Anybody;
  font-size: 24px;
  color: #f0e0ff;
  font-style: italic;
  text-transform: uppercase;
  margin-bottom: 16px;
}
</style>
