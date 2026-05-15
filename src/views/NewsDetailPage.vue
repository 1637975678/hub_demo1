<template>
  <div v-if="news" class="max-w-4xl mx-auto">
    <router-link to="/" class="font-label-mono text-label-mono text-tertiary-container hover:underline inline-flex items-center gap-1 mb-6">
      <span class="material-symbols-outlined text-sm">arrow_back</span> 返回首页
    </router-link>

    <article class="bg-surface-container-high border-2 border-tertiary-container p-8 relative overflow-hidden mb-8">
      <div class="absolute top-0 right-0 w-32 h-32 bg-tertiary-container/5 rounded-bl-full"></div>
      <div class="relative z-10">
        <div class="flex items-center gap-3 mb-6">
          <span :class="['news-detail-tag', news.tagColor]">{{ news.tag }}</span>
          <span class="font-label-mono text-label-mono text-outline-variant">{{ news.time }}</span>
        </div>

        <h1 class="font-headline-xl text-headline-xl text-primary italic uppercase mb-6">{{ news.title }}</h1>

        <div class="news-content font-body-lg text-on-surface leading-relaxed" v-html="renderedContent"></div>
      </div>
    </article>

    <!-- 评论区 -->
    <section>
      <h2 class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase mb-6 border-l-4 border-primary-container pl-3">
        评论 ({{ news.commentList?.length || 0 }})
      </h2>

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

      <div v-if="news.commentList?.length" class="space-y-4">
        <div v-for="c in news.commentList" :key="c.id" class="bg-surface-container border border-surface-variant p-4 flex gap-3">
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
    <p class="font-headline-lg text-headline-lg text-outline">资讯不存在</p>
    <router-link to="/" class="font-label-mono text-label-mono text-tertiary-container hover:underline mt-4 inline-block">返回首页</router-link>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { NEWS_ITEMS } from '@/js/utils/constants'

const route = useRoute()
const news = computed(() => NEWS_ITEMS.find(n => n.id === Number(route.params.id)) || null)

const commentList = ref([])
const newComment = ref('')

const renderedContent = computed(() => {
  if (!news.value) return ''
  return news.value.content
    .replace(/^### (.+)$/gm, '<h3 class="font-headline-lg text-headline-lg text-primary italic uppercase mt-6 mb-3">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="font-headline-lg text-headline-lg text-primary italic uppercase mt-8 mb-4 border-l-4 border-primary-container pl-3">$1</h2>')
    .replace(/^```([\s\S]*?)```$/gm, '<pre class="bg-surface-dim border border-surface-variant p-4 overflow-x-auto font-mono text-sm text-on-surface my-4"><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="bg-surface-variant text-tertiary-container px-1 py-0.5 text-sm font-mono">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold text-primary">$1</strong>')
    .replace(/\n- (.+)/g, '\n<li class="ml-4 mb-2 text-on-surface before:content-[\'—\'] before:text-outline-variant before:mr-2">$1</li>')
    .replace(/(<li.*<\/li>\n?)+/g, '<ul class="my-3">$&</ul>')
    .replace(/\n/g, '<br/>')
})

function submitComment() {
  if (!newComment.value.trim()) return
  commentList.value.push({
    id: Date.now(),
    author: '你',
    content: newComment.value,
    time: '刚刚',
  })
  news.value.commentList = commentList.value
  newComment.value = ''
}
</script>

<style scoped>
.news-detail-tag {
  font-family: 'JetBrains Mono';
  font-size: 10px;
  padding: 3px 10px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  transform: skewX(-8deg);
  display: inline-block;
}

.news-content :deep(h2) {
  font-family: Anybody;
  font-size: 22px;
  font-weight: 800;
  font-style: italic;
  color: #c090f0;
  text-transform: uppercase;
  margin-top: 32px;
  margin-bottom: 16px;
  border-left: 4px solid #a050f0;
  padding-left: 12px;
}

.news-content :deep(h3) {
  font-family: Anybody;
  font-size: 18px;
  font-weight: 700;
  font-style: italic;
  color: #d0b0ff;
  text-transform: uppercase;
  margin-top: 24px;
  margin-bottom: 12px;
}

.news-content :deep(strong) {
  font-weight: 700;
  color: #d0c0f0;
}

.news-content :deep(ul) {
  margin: 12px 0;
}

.news-content :deep(li) {
  margin-left: 16px;
  margin-bottom: 6px;
  color: rgba(255,255,255,0.75);
}

.news-content :deep(pre) {
  background: #1a1c20;
  border: 1px solid rgba(160,80,240,0.15);
  padding: 16px;
  overflow-x: auto;
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  margin: 16px 0;
}

.news-content :deep(code) {
  background: rgba(160,80,240,0.1);
  color: #c090f0;
  padding: 1px 6px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
}

.news-content :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 16px 0;
}

.news-content :deep(th) {
  font-family: 'JetBrains Mono';
  font-size: 12px;
  text-transform: uppercase;
  color: #c090f0;
  border-bottom: 2px solid rgba(160,80,240,0.3);
  padding: 8px 12px;
  text-align: left;
}

.news-content :deep(td) {
  font-family: 'Hanken Grotesk';
  font-size: 14px;
  color: rgba(255,255,255,0.7);
  border-bottom: 1px solid rgba(255,255,255,0.05);
  padding: 8px 12px;
}
</style>
