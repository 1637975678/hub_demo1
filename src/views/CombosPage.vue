<template>
  <div>
    <section class="combo-shell mb-10">
      <div>
        <p class="font-label-mono text-label-mono text-tertiary-container uppercase mb-3">Combo Database</p>
        <h1 class="font-headline-xl text-headline-xl text-primary italic uppercase glow-y mb-3">连招检索</h1>
        <p class="font-body-lg text-on-surface-variant max-w-2xl">
          按角色、起手式、资源消耗和场景筛选路线。后端接入后这里会直接读取 /api/combos 与 /api/characters/{id}/combos。
        </p>
      </div>
      <router-link to="/ai-recommend" class="btn-primary inline-flex items-center justify-center">
        <span class="un-slant">AI 推荐</span>
      </router-link>
    </section>

    <section class="combo-filter mb-8">
      <div class="relative lg:col-span-5">
        <span class="material-symbols-outlined absolute left-4 top-3.5 text-on-surface-variant">search</span>
        <input v-model="store.filters.q" class="input-sf6 pl-12" type="text" placeholder="搜索起手式、路线、角色..." />
      </div>

      <select v-model="store.filters.characterId" class="filter-select">
        <option value="">全部角色</option>
        <option v-for="c in characters.characters" :key="c.id" :value="c.id">{{ c.name }} / {{ c.nameJa }}</option>
      </select>

      <select v-model="store.filters.type" class="filter-select">
        <option value="">全部类型</option>
        <option value="optimal">最优</option>
        <option value="meterless">无消耗</option>
        <option value="high-damage">高伤</option>
        <option value="corner">角落</option>
      </select>

      <button
        :class="['filter-toggle', { active: store.filters.cornerOnly === true }]"
        @click="store.filters.cornerOnly = store.filters.cornerOnly === true ? undefined : true"
      >
        <span class="material-symbols-outlined text-base">crop_square</span>
        角落限定
      </button>
    </section>

    <div class="flex items-center justify-between mb-5">
      <span class="font-label-mono text-label-mono text-outline">共 {{ store.filteredCombos.length }} 条连招</span>
      <button class="font-label-mono text-label-mono text-tertiary-container hover:underline" @click="resetFilters">重置筛选</button>
    </div>

    <div v-if="store.loading" class="py-20 text-center font-headline-lg text-outline italic">LOADING...</div>
    <div v-else-if="store.error" class="py-20 text-center font-label-mono text-error">{{ store.error }}</div>
    <div v-else-if="store.filteredCombos.length" class="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
      <router-link v-for="combo in store.filteredCombos" :key="combo.id" :to="`/combos/${combo.id}`" class="block">
        <ComboResultCard :combo="combo" />
      </router-link>
    </div>
    <div v-else class="empty-state">
      <span class="material-symbols-outlined text-5xl text-outline-variant mb-3">sports_mma</span>
      <p class="font-headline-lg text-outline italic">没有匹配的连招</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import ComboResultCard from '@/components/common/ComboResultCard.vue'
import { useCharacterStore } from '@/js/stores/characters'
import { useComboStore } from '@/js/stores/combos'

const route = useRoute()
const characters = useCharacterStore()
const store = useComboStore()

function resetFilters() {
  store.filters.q = ''
  store.filters.characterId = ''
  store.filters.type = ''
  store.filters.cornerOnly = undefined
}

onMounted(() => {
  if (route.query.q) store.filters.q = String(route.query.q)
  if (!store.combos.length) store.loadCombos()
})
</script>

<style scoped>
.combo-shell {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
  padding: 32px;
  background: linear-gradient(135deg, rgba(128,64,192,0.14), rgba(17,19,24,0.7));
  border: 1px solid rgba(160,80,240,0.24);
  clip-path: polygon(0 0, 100% 0, 98.5% 100%, 0 100%);
}

.combo-filter {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 16px;
  align-items: center;
}

.filter-select {
  grid-column: span 3 / span 3;
  width: 100%;
  background: #111318;
  border: 2px solid #333539;
  color: #e2e2e8;
  padding: 12px 14px;
  font-family: 'JetBrains Mono';
  font-size: 13px;
  outline: none;
}

.filter-select:focus { border-color: #8040c0; box-shadow: 0 0 12px rgba(140,60,220,0.3); }

.filter-toggle {
  grid-column: span 1 / span 1;
  min-height: 48px;
  border: 2px solid #333539;
  color: #c8c0d8;
  font-family: 'JetBrains Mono';
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.2s;
}

.filter-toggle.active,
.filter-toggle:hover {
  border-color: #8040c0;
  color: #f0e0ff;
  background: rgba(128,64,192,0.18);
}

.empty-state {
  min-height: 260px;
  border: 1px dashed rgba(160,80,240,0.28);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

@media (max-width: 1024px) {
  .combo-shell { align-items: flex-start; flex-direction: column; }
  .combo-filter { grid-template-columns: 1fr; }
  .combo-filter > *,
  .filter-select,
  .filter-toggle { grid-column: auto; }
}
</style>
