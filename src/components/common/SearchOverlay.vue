<template>
  <Teleport to="body">
    <transition name="search-modal">
      <div v-if="ui.showSearch" class="search-backdrop" @click.self="ui.closeSearch()">
        <section class="search-panel">
          <button class="close-btn" @click="ui.closeSearch()">
            <span class="material-symbols-outlined">close</span>
          </button>
          <h2 class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase mb-5 border-l-4 border-primary-container pl-3">全局搜索</h2>
          <div class="relative mb-6">
            <input v-model="q" class="input-sf6 pl-12" placeholder="搜索角色、连招、帖子..." @keyup.enter="runSearch" />
            <span class="material-symbols-outlined absolute left-4 top-3.5 text-on-surface-variant">search</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="result-col">
              <h3>帖子</h3>
              <router-link v-for="p in results.posts" :key="p.id" :to="`/community/${p.id}`" @click="ui.closeSearch()">{{ p.title || p.content }}</router-link>
            </div>
            <div class="result-col">
              <h3>角色</h3>
              <router-link v-for="c in results.characters" :key="c.id" :to="`/characters/${c.id}`" @click="ui.closeSearch()">{{ c.name }} / {{ c.nameJa }}</router-link>
            </div>
            <div class="result-col">
              <h3>连招</h3>
              <router-link v-for="c in results.combos" :key="c.id" :to="`/combos/${c.id}`" @click="ui.closeSearch()">{{ c.characterName }} {{ c.route }}</router-link>
            </div>
          </div>
        </section>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue'
import { api } from '@/js/api'
import { useUiStore } from '@/js/stores/ui'

const ui = useUiStore()
const q = ref('')
const results = ref({ posts: [], characters: [], combos: [], news: [] })

async function runSearch() {
  results.value = await api.globalSearch({ q: q.value })
}

watch(() => ui.showSearch, (open) => {
  if (open) {
    q.value = ''
    results.value = { posts: [], characters: [], combos: [], news: [] }
  }
})
</script>

<style scoped>
.search-backdrop {
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(17,19,24,0.86);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 96px 20px 20px;
}
.search-panel {
  position: relative;
  width: min(920px, 100%);
  background: rgba(30,32,36,0.96);
  border: 1px solid rgba(160,80,240,0.28);
  padding: 28px;
}
.close-btn {
  position: absolute;
  top: 18px;
  right: 18px;
  color: #c8c0d8;
}
.result-col {
  min-height: 160px;
  border: 1px solid rgba(160,80,240,0.14);
  padding: 16px;
}
.result-col h3 {
  font-family: Anybody;
  color: #f0e0ff;
  font-style: italic;
  text-transform: uppercase;
  margin-bottom: 12px;
}
.result-col a {
  display: block;
  color: #c8c0d8;
  font-family: 'JetBrains Mono';
  font-size: 12px;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255,255,255,0.05);
}
.result-col a:hover { color: #d0a0ff; }
.search-modal-enter-active,
.search-modal-leave-active { transition: opacity 0.2s ease; }
.search-modal-enter-from,
.search-modal-leave-to { opacity: 0; }
</style>
