<template>
  <div v-if="post" class="max-w-4xl mx-auto">
    <router-link to="/community" class="font-label-mono text-label-mono text-tertiary-container hover:underline inline-flex items-center gap-1 mb-6">
      <span class="material-symbols-outlined text-sm">arrow_back</span> 返回社区
    </router-link>

    <article class="bg-surface-container-high border-2 border-tertiary-container p-8 relative overflow-hidden mb-8">
      <div class="absolute top-0 right-0 w-32 h-32 bg-tertiary-container/5 rounded-bl-full"></div>
      <div class="relative z-10">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 bg-surface border border-outline flex items-center justify-center slanted">
            <span class="material-symbols-outlined text-outline un-slant">person</span>
          </div>
          <div>
            <div class="font-body-lg text-primary font-bold">{{ post.author }}</div>
            <div class="font-label-mono text-label-mono text-outline-variant">{{ post.time }}</div>
          </div>
        </div>

        <h1 v-if="post.title" class="font-headline-xl text-headline-xl text-primary italic uppercase mb-4">{{ post.title }}</h1>
        <p class="font-body-lg text-on-surface leading-relaxed mb-6">{{ post.content }}</p>

        <div v-if="post.image" class="w-full aspect-video bg-surface-dim border border-surface-variant mb-6 overflow-hidden">
          <img :src="post.image" class="w-full h-full object-cover" />
        </div>

        <div v-if="post.tags" class="flex gap-2 mb-6">
          <span v-for="t in post.tags" :key="t" class="font-label-mono text-label-mono bg-surface-variant text-outline px-2 py-1 slanted"><span class="un-slant inline-block">#{{ t }}</span></span>
        </div>

        <div class="flex items-center gap-6 border-t border-surface-variant pt-6">
          <button @click="store.toggleLike(post.id)" :class="['flex items-center gap-2 transition-colors', post.liked ? 'text-primary-container' : 'text-outline hover:text-primary-container']">
            <span class="material-symbols-outlined" :style="post.liked ? 'font-variation-settings: &quot;FILL&quot; 1' : ''">thumb_up</span>
            <span class="font-label-mono text-label-mono">{{ post.likes }}</span>
          </button>
          <span class="flex items-center gap-2 text-outline">
            <span class="material-symbols-outlined">chat_bubble</span>
            <span class="font-label-mono text-label-mono">{{ post.comments }}</span>
          </span>
        </div>
      </div>
    </article>

    <!-- 评论区 -->
    <section>
      <h2 class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase mb-6 border-l-4 border-primary-container pl-3">
        评论 ({{ post.commentList?.length || 0 }})
      </h2>

      <!-- 写评论 -->
      <div class="flex gap-3 mb-8">
        <div class="w-10 h-10 bg-surface-dim border border-primary-container flex-shrink-0 flex items-center justify-center slanted">
          <span class="material-symbols-outlined text-primary-container un-slant">person</span>
        </div>
        <div class="flex-grow flex gap-3">
          <input v-model="newComment" type="text" class="flex-grow bg-surface border-2 border-surface-variant text-on-surface py-2.5 px-4 font-body-md focus:outline-none focus:border-tertiary-container transition-all" placeholder="写下你的评论..." @keyup.enter="submitComment" />
          <button @click="submitComment" :disabled="!newComment.trim()" class="bg-primary-container text-on-primary-container font-label-mono font-bold uppercase px-6 py-2.5 hover:bg-primary hover:text-on-primary transition-all disabled:opacity-30 disabled:cursor-not-allowed">
            发布
          </button>
        </div>
      </div>

      <!-- 评论列表 -->
      <div v-if="post.commentList?.length" class="space-y-4">
        <div v-for="c in post.commentList" :key="c.id" class="bg-surface-container border border-surface-variant p-4 flex gap-3">
          <div class="w-8 h-8 bg-surface-dim border border-outline flex-shrink-0 flex items-center justify-center slanted">
            <span class="material-symbols-outlined text-outline un-slant text-sm">person</span>
          </div>
          <div class="flex-grow">
            <div class="flex items-center gap-2 mb-1">
              <span class="font-label-mono text-label-mono text-primary font-bold">{{ c.author }}</span>
              <span class="font-label-mono text-xs text-outline-variant">{{ c.time }}</span>
            </div>
            <p class="font-body-md text-on-surface">{{ c.content }}</p>
          </div>
        </div>
      </div>
      <div v-else class="text-center py-8">
        <p class="font-label-mono text-outline-variant">暂无评论，来说两句吧</p>
      </div>
    </section>
  </div>

  <div v-else class="text-center py-20">
    <span class="material-symbols-outlined text-6xl text-outline-variant mb-4">article</span>
    <p class="font-headline-lg text-headline-lg text-outline">帖子不存在</p>
    <router-link to="/community" class="font-label-mono text-label-mono text-tertiary-container hover:underline mt-4 inline-block">返回社区</router-link>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCommunityStore } from '@/js/stores/community'

const route = useRoute()
const store = useCommunityStore()
const post = computed(() => store.findById(route.params.id))
const newComment = ref('')

function submitComment() {
  if (!newComment.value.trim()) return
  store.addComment(post.value.id, '你', newComment.value)
  newComment.value = ''
}
</script>
