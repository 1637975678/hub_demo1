<template>
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
    <!-- Sidebar -->
    <aside class="hidden lg:block lg:col-span-3 space-y-8">
      <div class="bg-surface-container border-2 border-tertiary-container relative p-6 slanted overflow-hidden">
        <div class="absolute inset-0 grit opacity-50"></div>
        <h3 class="font-headline-lg text-headline-lg-mobile text-primary italic mb-6 relative z-10 border-b-2 border-surface-variant pb-2">{{ $t('community.tags') }}</h3>
        <div class="flex flex-wrap gap-3 relative z-10">
          <a v-for="t in TRENDING_TAGS" :key="t" class="font-label-mono text-label-mono bg-surface-variant text-tertiary-container px-3 py-1 hover:bg-tertiary-container hover:text-surface-dim transition-colors slanted" href="#"><span class="un-slant inline-block">#{{ t }}</span></a>
        </div>
      </div>
      <div class="bg-surface-container-highest p-6 border-l-4 border-secondary-container">
        <h3 class="font-headline-lg text-headline-lg-mobile text-primary italic mb-4">{{ $t('community.top') }}</h3>
        <ul class="space-y-4">
          <li v-for="u in TOP_CONTRIBUTORS" :key="u" class="flex items-center gap-3">
            <div class="w-10 h-10 bg-surface-dim border border-primary-container flex items-center justify-center slanted"><span class="material-symbols-outlined text-primary-container un-slant">person</span></div>
            <span class="font-label-mono text-label-mono text-primary">{{ u }}</span>
          </li>
        </ul>
      </div>
    </aside>

    <!-- Main Feed -->
    <div class="col-span-1 lg:col-span-9 space-y-8">
      <!-- Search -->
      <div class="w-full relative">
        <input v-model="searchQuery" class="w-full bg-surface-container text-primary font-label-mono text-label-mono border-b-2 border-surface-variant focus:border-tertiary-container focus:outline-none py-3 px-4 pl-12 slanted placeholder:text-on-surface-variant transition-colors focus:shadow-[0_4px_12px_rgba(140,60,220,0.25)]" :placeholder="$t('community.search')" type="text" />
        <span class="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant slanted">search</span>
      </div>

      <!-- Posts -->
      <div class="space-y-6">
        <router-link v-for="p in filteredPosts" :key="p.id" :to="`/community/${p.id}`" class="block">
          <PostCard :post="p" />
        </router-link>
      </div>

      <div class="flex justify-center">
        <button class="bg-transparent border-2 border-primary-container text-primary-container font-display-lg text-body-md uppercase tracking-wider px-8 py-3 hover:bg-primary-container hover:text-surface-dim transition-all slanted font-bold">
          <span class="un-slant inline-block">{{ $t('community.loadMore') }}</span>
        </button>
      </div>
    </div>

    <!-- 发帖 FAB -->
    <button @click="showComposer = true" class="fab-btn" :title="$t('community.post')">
      <span class="material-symbols-outlined text-3xl">edit</span>
    </button>

    <!-- 发帖弹窗 -->
    <Teleport to="body">
      <transition name="modal">
        <div v-if="showComposer" class="fixed inset-0 z-[100] flex items-center justify-center bg-surface-dim/80 backdrop-blur-sm" @click.self="showComposer = false">
          <div class="composer-glass">
            <div class="composer-aura-top"></div>
            <div class="composer-aura-line-top"></div>
            <div class="composer-aura-bot"></div>
            <div class="composer-aura-line-bot"></div>
            <div class="composer-aura-down"></div>
            <button @click="showComposer = false" class="absolute top-4 right-4 z-20 text-on-surface-variant hover:text-primary transition-colors">
              <span class="material-symbols-outlined">close</span>
            </button>
            <div class="relative z-10 p-8 pt-12">
              <h2 class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase mb-6 border-l-4 border-primary-container pl-3">{{ $t('community.post') }}</h2>
              <input v-model="newTitle" type="text" class="input-sf6 mb-4" placeholder="标题" />
              <textarea v-model="newContent" class="w-full bg-surface-dim border border-surface-variant text-on-surface p-4 font-body-md focus:border-secondary-container focus:ring-1 focus:ring-secondary-container focus:outline-none transition-colors resize-none h-36 mb-4" :placeholder="$t('community.placeholder')"></textarea>
              <button @click="handlePost" class="w-full bg-primary-container text-on-primary-container font-display-lg text-body-md italic font-bold uppercase py-3.5 slanted hover:bg-primary hover:text-on-primary hover:shadow-[4px_4px_0_rgba(140,60,220,0.8)] hover:-translate-y-0.5 transition-all duration-200 shadow-[0_0_20px_rgba(160,80,240,0.4),0_0_6px_rgba(180,120,240,0.5)]">
                <span class="un-slant block">{{ $t('community.post') }}</span>
              </button>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { TRENDING_TAGS, TOP_CONTRIBUTORS } from '@/js/utils/constants'
import { useI18nStore } from '@/js/stores/i18n'
import { useCommunityStore } from '@/js/stores/community'
import PostCard from '@/components/common/PostCard.vue'

const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }

const store = useCommunityStore()
const searchQuery = ref('')
const showComposer = ref(false)
const newTitle = ref('')
const newContent = ref('')

const filteredPosts = computed(() => {
  if (!searchQuery.value.trim()) return store.posts
  const q = searchQuery.value.toLowerCase()
  return store.posts.filter(p =>
    (p.title && p.title.toLowerCase().includes(q)) ||
    p.content.toLowerCase().includes(q)
  )
})

function handlePost() {
  if (!newContent.value.trim()) return
  store.createPost($t('community.you'), newTitle.value, newContent.value)
  newTitle.value = ''
  newContent.value = ''
  showComposer.value = false
}
</script>

<style scoped>
.fab-btn {
  position: fixed;
  bottom: 32px;
  left: 32px;
  z-index: 30;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: rgba(140, 60, 220, 0.85);
  border: 1px solid rgba(200, 140, 255, 0.5);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 0 24px rgba(160, 80, 240, 0.5), 0 0 8px rgba(180, 120, 240, 0.4);
  transition: all 0.3s;
}
.fab-btn:hover {
  background: rgba(160, 80, 240, 0.95);
  box-shadow: 0 0 40px rgba(160, 80, 240, 0.7), 0 0 16px rgba(200, 140, 255, 0.5);
  transform: scale(1.08);
}

/* 发帖弹窗 */
.composer-glass {
  position: relative;
  width: 100%;
  max-width: 36rem;
  margin: 0 1rem;
  background: rgba(20, 10, 40, 0.45);
  backdrop-filter: blur(24px) saturate(150%);
  -webkit-backdrop-filter: blur(24px) saturate(150%);
  border: 1px solid rgba(160, 80, 240, 0.15);
  overflow: visible;
}
.composer-aura-top {
  position: absolute; top: 0; left: 0; right: 0; height: 24px; pointer-events: none;
  background: linear-gradient(to bottom, rgba(160,80,240,0.3) 0%, transparent 100%);
}
.composer-aura-line-top {
  position: absolute; top: 0; left: 0; right: 0; height: 1px; pointer-events: none;
  background: rgba(200,140,255,0.6);
  box-shadow: 0 0 4px rgba(180,120,240,0.5);
}
.composer-aura-bot {
  position: absolute; bottom: 0; left: 0; right: 0; height: 48px; pointer-events: none;
  background: linear-gradient(to top, rgba(160,80,240,0.4) 0%, transparent 100%);
}
.composer-aura-line-bot {
  position: absolute; bottom: 0; left: 0; right: 0; height: 1px; pointer-events: none;
  background: #d0a0ff;
  box-shadow: 0 0 6px rgba(200,140,255,0.8);
}
.composer-aura-down {
  position: absolute; bottom: -36px; left: 0; right: 0; height: 36px; pointer-events: none;
  background: linear-gradient(to bottom, rgba(160,80,240,0.35) 0%, transparent 100%);
}

.modal-enter-active { transition: opacity 0.3s ease; }
.modal-enter-active > div { transition: transform 0.3s ease; }
.modal-leave-active { transition: opacity 0.2s ease; }
.modal-leave-active > div { transition: transform 0.2s ease; }
.modal-enter-from { opacity: 0; }
.modal-enter-from > div { transform: scale(0.95) translateY(16px); }
.modal-leave-to { opacity: 0; }
.modal-leave-to > div { transform: scale(0.95) translateY(8px); }
</style>
