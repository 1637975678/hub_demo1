<template>
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
    <!-- Sidebar -->
    <aside class="hidden lg:block lg:col-span-3 space-y-8">
      <div class="bg-surface-container border-2 border-tertiary-container relative p-6 slanted overflow-hidden">
        <div class="absolute inset-0 grit opacity-50"></div>
        <h3 class="font-headline-lg text-headline-lg-mobile text-primary italic mb-6 relative z-10 border-b-2 border-surface-variant pb-2">{{ $t('community.tags') }}</h3>
        <div class="flex flex-wrap gap-3 relative z-10">
          <button v-for="t in TRENDING_TAGS" :key="t" :class="['font-label-mono text-label-mono px-3 py-1 transition-colors slanted', store.activeTag === t ? 'bg-tertiary-container text-surface-dim' : 'bg-surface-variant text-tertiary-container hover:bg-tertiary-container hover:text-surface-dim']" @click="store.setTag(t)">
            <span class="un-slant inline-block">#{{ t }}</span>
          </button>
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
      <div class="community-toolbar">
        <div class="w-full relative">
          <input v-model="store.query" class="w-full bg-surface-container text-primary font-label-mono text-label-mono border-b-2 border-surface-variant focus:border-tertiary-container focus:outline-none py-3 px-4 pl-12 slanted placeholder:text-on-surface-variant transition-colors focus:shadow-[0_4px_12px_rgba(140,60,220,0.25)]" :placeholder="$t('community.search')" type="text" />
          <span class="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant slanted">search</span>
        </div>
        <select v-model="store.sort" class="sort-select">
          <option value="latest">最新发布</option>
          <option value="likes">点赞最多</option>
          <option value="comments">评论最多</option>
        </select>
      </div>
      <div v-if="store.activeTag" class="font-label-mono text-label-mono text-outline">
        当前标签：<button class="text-tertiary-container hover:underline" @click="store.setTag(store.activeTag)">#{{ store.activeTag }} ×</button>
      </div>

      <!-- Posts -->
      <div class="space-y-6">
        <router-link v-for="p in store.pagedPosts" :key="p.id" :to="`/community/${p.id}`" class="block">
          <PostCard :post="p" />
        </router-link>
      </div>

      <div class="pagination-bar">
        <button :disabled="store.page === 1" @click="store.setPage(store.page - 1)">
          <span class="material-symbols-outlined">chevron_left</span>
        </button>
        <span>{{ store.page }} / {{ store.totalPages }}</span>
        <button :disabled="store.page === store.totalPages" @click="store.setPage(store.page + 1)">
          <span class="material-symbols-outlined">chevron_right</span>
        </button>
      </div>
    </div>

    <Teleport to="body">
      <button @click="showComposer = true" class="fab-btn" :title="$t('community.post')">
        <span class="material-symbols-outlined text-3xl">edit</span>
      </button>
    </Teleport>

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
              <input v-model="newTags" type="text" class="input-sf6 mb-4" placeholder="标签，用逗号分隔，例如：求助, 连招" />
              <textarea v-model="newContent" class="w-full bg-surface-dim border border-surface-variant text-on-surface p-4 font-body-md focus:border-secondary-container focus:ring-1 focus:ring-secondary-container focus:outline-none transition-colors resize-none h-36 mb-4" :placeholder="$t('community.placeholder')"></textarea>
              <div v-if="postImagePreview" class="image-preview mb-4">
                <img :src="postImagePreview" alt="" />
                <button @click="clearPostImage" type="button">
                  <span class="material-symbols-outlined text-sm">close</span>
                </button>
              </div>
              <div class="composer-actions">
                <label class="image-picker">
                  <input type="file" accept="image/*" class="hidden" @change="handlePostImage" />
                  <span class="material-symbols-outlined text-base">image</span>
                  图片
                </label>
              </div>
              <button @click="handlePost" :disabled="!canPost" class="w-full bg-primary-container text-on-primary-container font-display-lg text-body-md italic font-bold uppercase py-3.5 slanted hover:bg-primary hover:text-on-primary hover:shadow-[4px_4px_0_rgba(140,60,220,0.8)] hover:-translate-y-0.5 transition-all duration-200 shadow-[0_0_20px_rgba(160,80,240,0.4),0_0_6px_rgba(180,120,240,0.5)] disabled:opacity-40 disabled:cursor-not-allowed">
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
import { fileToDataUrl } from '@/js/utils/imageUpload'
import PostCard from '@/components/common/PostCard.vue'

const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }

const store = useCommunityStore()
const showComposer = ref(false)
const newTitle = ref('')
const newTags = ref('')
const newContent = ref('')
const postImagePreview = ref('')
const imageError = ref('')
const canPost = computed(() => newContent.value.trim() || postImagePreview.value)

async function handlePost() {
  if (!canPost.value) return
  const tags = newTags.value.split(/[,，]/).map(t => t.trim()).filter(Boolean)
  await store.createPost($t('community.you'), newTitle.value, newContent.value, postImagePreview.value, tags)
  newTitle.value = ''
  newTags.value = ''
  newContent.value = ''
  clearPostImage()
  showComposer.value = false
}

async function handlePostImage(event) {
  try {
    imageError.value = ''
    postImagePreview.value = await fileToDataUrl(event.target.files?.[0])
  } catch (e) {
    imageError.value = e.message
  } finally {
    event.target.value = ''
  }
}

function clearPostImage() {
  postImagePreview.value = ''
  imageError.value = ''
}
</script>

<style scoped>
.fab-btn {
  position: fixed;
  bottom: max(96px, calc(72px + env(safe-area-inset-bottom)));
  right: 32px;
  z-index: 90;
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

.community-toolbar {
  display: grid;
  grid-template-columns: 1fr 160px;
  gap: 16px;
  align-items: center;
}

.sort-select {
  height: 48px;
  background: #111318;
  border: 2px solid #333539;
  color: #e2e2e8;
  font-family: 'JetBrains Mono';
  font-size: 12px;
  padding: 0 12px;
  outline: none;
}
.sort-select:focus { border-color: #8040c0; }

.pagination-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  font-family: 'JetBrains Mono';
  color: #c8c0d8;
}
.pagination-bar button {
  width: 42px;
  height: 42px;
  border: 1px solid rgba(160, 80, 240, 0.35);
  color: #d0a0ff;
  display: flex;
  align-items: center;
  justify-content: center;
}
.pagination-bar button:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .fab-btn {
    right: 20px;
    bottom: max(84px, calc(64px + env(safe-area-inset-bottom)));
  }
  .community-toolbar { grid-template-columns: 1fr; }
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

.composer-actions {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 16px;
}

.image-picker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #d0a0ff;
  border: 1px solid rgba(160, 80, 240, 0.35);
  padding: 8px 12px;
  font-family: 'JetBrains Mono';
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}
.image-picker:hover {
  background: rgba(160, 80, 240, 0.14);
  border-color: rgba(200, 140, 255, 0.6);
}

.image-preview {
  position: relative;
  border: 1px solid rgba(160, 80, 240, 0.22);
  background: #111318;
  max-height: 220px;
  overflow: hidden;
}
.image-preview img {
  width: 100%;
  max-height: 220px;
  object-fit: cover;
  display: block;
}
.image-preview button {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background: rgba(17,19,24,0.78);
  border: 1px solid rgba(255,255,255,0.18);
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
