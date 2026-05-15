<template>
  <div>
    <div class="mb-10 border-b-4 border-surface-container-highest pb-6">
      <h1 class="font-headline-xl text-headline-xl text-primary italic uppercase tracking-tighter mb-2 glow-y">{{ $t('fav.title') }}</h1>
      <p class="font-body-lg text-on-surface-variant">{{ $t('fav.subtitle') }}</p>
    </div>

    <!-- 分类切换 -->
    <div class="flex gap-4 mb-10">
      <button @click="tab = 'combos'" :class="['fav-tab', tab === 'combos' ? 'fav-tab-active' : '']">
        <span class="material-symbols-outlined text-xl mr-2">sports_martial_arts</span>
        {{ $t('fav.combos') }}
      </button>
      <button @click="tab = 'posts'" :class="['fav-tab', tab === 'posts' ? 'fav-tab-active' : '']">
        <span class="material-symbols-outlined text-xl mr-2">forum</span>
        {{ $t('fav.posts') }}
      </button>
    </div>

    <!-- 连招收藏 -->
    <div v-if="tab === 'combos'" class="space-y-4">
      <div v-if="savedCombos.length === 0" class="text-center py-16">
        <span class="material-symbols-outlined text-6xl text-outline-variant mb-4">bookmark</span>
        <p class="font-headline-lg text-headline-lg-mobile text-outline italic">{{ $t('fav.emptyCombos') }}</p>
      </div>
      <router-link v-for="c in savedCombos" :key="c.id" :to="`/combos/${c.id}`" class="bg-surface-container border border-surface-variant p-5 flex flex-col gap-2 hover:border-tertiary-container/50 transition-colors cursor-pointer group">
        <div class="flex justify-between items-start">
          <div>
            <h4 class="font-body-lg text-body-lg text-primary font-bold">{{ c.route }}</h4>
            <div class="font-label-mono text-label-mono text-outline flex items-center gap-2 mt-1">
              <template v-for="(m, i) in c.route.split(' > ')" :key="i">
                <span v-if="i > 0" class="material-symbols-outlined text-sm text-tertiary-container">chevron_right</span>
                <span :class="{ 'text-tertiary-container font-bold': m.includes('DR') || m.includes('绿冲') }">{{ m }}</span>
              </template>
            </div>
          </div>
          <span class="bg-tertiary-container text-on-tertiary-container font-label-mono text-xs px-2 py-0.5 slanted">{{ c.difficulty }}</span>
        </div>
        <div class="flex gap-6 mt-2 text-xs font-label-mono">
          <span class="text-primary-container">{{ c.damage }} DMG</span>
          <span class="text-tertiary-container">{{ c.driveCost }} Drive</span>
          <span class="text-outline">{{ c.starter }} 起手</span>
          <span v-if="c.cornerOnly" class="text-secondary">{{ $t('common.corner') }}</span>
        </div>
        <button @click.prevent="removeCombo(c.id)" class="self-end text-outline hover:text-error transition-colors mt-2">
          <span class="material-symbols-outlined text-sm">delete</span>
        </button>
      </router-link>
    </div>

    <!-- 帖子收藏 -->
    <div v-if="tab === 'posts'" class="space-y-6">
      <div v-if="savedPosts.length === 0" class="text-center py-16">
        <span class="material-symbols-outlined text-6xl text-outline-variant mb-4">bookmark</span>
        <p class="font-headline-lg text-headline-lg-mobile text-outline italic">{{ $t('fav.emptyPosts') }}</p>
      </div>
      <PostCard v-for="p in savedPosts" :key="p.id" :post="p" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18nStore } from '@/js/stores/i18n'
import { useCharacterStore } from '@/js/stores/characters'
import PostCard from '@/components/common/PostCard.vue'

const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }

const store = useCharacterStore()
const tab = ref('combos')

const savedCombos = ref(store.characters[0].combos.map(c => ({
  ...c,
  characterId: store.characters[0].id,
  characterName: store.characters[0].name,
  characterAvatar: store.characters[0].avatar,
  saCost: c.route.includes('SA3') ? 3 : c.route.includes('SA1') ? 1 : 0,
})))
const savedPosts = ref([])

function removeCombo(id) {
  savedCombos.value = savedCombos.value.filter(c => c.id !== id)
}
</script>

<style scoped>
.fav-tab {
  display: flex;
  align-items: center;
  padding: 10px 24px;
  background: transparent;
  border: 1px solid rgba(160, 80, 240, 0.15);
  color: rgba(255,255,255,0.5);
  font-family: Anybody;
  font-size: 18px;
  font-weight: 800;
  font-style: italic;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s;
}
.fav-tab:hover { border-color: rgba(160, 80, 240, 0.4); color: #d0a0ff; }
.fav-tab-active {
  background: rgba(160, 80, 240, 0.15);
  border-color: rgba(160, 80, 240, 0.5);
  color: #d0a0ff;
  box-shadow: 0 0 16px rgba(140, 60, 220, 0.2);
}
</style>
