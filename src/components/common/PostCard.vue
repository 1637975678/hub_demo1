<template>
  <article class="bg-surface-container-high border-2 border-surface-variant hover:border-tertiary-container transition-colors p-6 relative overflow-hidden group cursor-pointer">
    <div class="absolute top-0 right-0 w-24 h-24 bg-tertiary-container/5 rounded-bl-full group-hover:bg-tertiary-container/10 transition-colors"></div>
    <div class="flex items-center gap-4 mb-4 relative z-10">
      <div class="w-10 h-10 bg-surface border border-outline flex items-center justify-center slanted">
        <span class="material-symbols-outlined text-outline un-slant">person</span>
      </div>
      <div>
        <div class="font-body-lg text-primary font-bold">{{ post.author }}</div>
        <div class="font-label-mono text-label-mono text-outline-variant">{{ post.time }}</div>
      </div>
    </div>
    <h2 v-if="post.title" class="font-headline-lg text-headline-lg-mobile text-primary italic mb-2 relative z-10">{{ post.title }}</h2>
    <p class="font-body-md text-on-surface mb-4 relative z-10 line-clamp-2">{{ post.content }}</p>
    <div v-if="post.image || post.imageUrl" class="w-full h-64 bg-surface-dim border border-surface-variant mb-4 relative overflow-hidden slanted">
      <img :src="post.image || post.imageUrl" class="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
    </div>
    <div v-if="post.tags" class="flex gap-2 mb-4 relative z-10">
      <span v-for="t in post.tags" :key="t" class="font-label-mono text-label-mono bg-surface-variant text-outline px-2 py-1 slanted"><span class="un-slant inline-block">#{{ t }}</span></span>
    </div>
    <div class="flex items-center gap-6 relative z-10">
      <button @click.prevent="store.toggleLike(post.id)" :class="['flex items-center gap-2 transition-colors', post.liked ? 'text-primary-container' : 'text-outline hover:text-primary-container']">
        <span class="material-symbols-outlined" :style="post.liked ? 'font-variation-settings: &quot;FILL&quot; 1' : ''">thumb_up</span>
        <span class="font-label-mono text-label-mono">{{ post.likes }}</span>
      </button>
      <span class="flex items-center gap-2 text-outline">
        <span class="material-symbols-outlined">chat_bubble</span>
        <span class="font-label-mono text-label-mono">{{ post.commentCount ?? post.comments ?? 0 }}</span>
      </span>
    </div>
  </article>
</template>

<script setup>
import { useCommunityStore } from '@/js/stores/community'
const store = useCommunityStore()
defineProps({ post: Object })
</script>
