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

        <div v-if="!editing">
          <h1 v-if="post.title" class="font-headline-xl text-headline-xl text-primary italic uppercase mb-4">{{ post.title }}</h1>
          <p class="font-body-lg text-on-surface leading-relaxed mb-6">{{ post.content }}</p>
        </div>
        <div v-else class="space-y-4 mb-6">
          <input v-model="editForm.title" class="input-sf6" placeholder="标题" />
          <textarea v-model="editForm.content" class="w-full bg-surface-dim border border-surface-variant text-on-surface p-4 font-body-md focus:border-secondary-container focus:ring-1 focus:ring-secondary-container focus:outline-none transition-colors resize-none h-36" placeholder="正文"></textarea>
          <input v-model="editForm.tagsText" class="input-sf6" placeholder="标签，用逗号分隔" />
        </div>

        <div v-if="post.image || post.imageUrl" class="w-full aspect-video bg-surface-dim border border-surface-variant mb-6 overflow-hidden">
          <img :src="post.image || post.imageUrl" class="w-full h-full object-cover" />
        </div>

        <div v-if="post.tags" class="flex gap-2 mb-6">
          <span v-for="t in post.tags" :key="t" class="font-label-mono text-label-mono bg-surface-variant text-outline px-2 py-1 slanted"><span class="un-slant inline-block">#{{ t }}</span></span>
        </div>

        <div class="flex items-center flex-wrap gap-6 border-t border-surface-variant pt-6">
          <button @click="store.toggleLike(post.id)" :class="['flex items-center gap-2 transition-colors', post.liked ? 'text-primary-container' : 'text-outline hover:text-primary-container']">
            <span class="material-symbols-outlined" :style="post.liked ? 'font-variation-settings: &quot;FILL&quot; 1' : ''">thumb_up</span>
            <span class="font-label-mono text-label-mono">{{ post.likes }}</span>
          </button>
          <button @click="store.toggleFavorite(post.id)" :class="['flex items-center gap-2 transition-colors', post.favorited ? 'text-secondary' : 'text-outline hover:text-secondary']">
            <span class="material-symbols-outlined" :style="post.favorited ? 'font-variation-settings: &quot;FILL&quot; 1' : ''">bookmark</span>
            <span class="font-label-mono text-label-mono">{{ post.favorited ? '已收藏' : '收藏' }}</span>
          </button>
          <span class="flex items-center gap-2 text-outline">
            <span class="material-symbols-outlined">chat_bubble</span>
            <span class="font-label-mono text-label-mono">{{ post.commentCount ?? post.comments ?? 0 }}</span>
          </span>
          <div class="ml-auto flex gap-3">
            <button v-if="!editing" class="detail-action" @click="startEdit">
              <span class="material-symbols-outlined text-sm">edit</span> 编辑
            </button>
            <button v-if="editing" class="detail-action" @click="saveEdit">
              <span class="material-symbols-outlined text-sm">check</span> 保存
            </button>
            <button v-if="editing" class="detail-action" @click="editing = false">
              <span class="material-symbols-outlined text-sm">close</span> 取消
            </button>
            <button class="detail-action danger" @click="removePost">
              <span class="material-symbols-outlined text-sm">delete</span> 删除
            </button>
          </div>
        </div>
      </div>
    </article>

    <!-- 评论区 -->
    <section>
      <h2 class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase mb-6 border-l-4 border-primary-container pl-3">
        评论 ({{ post.commentCount ?? post.comments ?? 0 }})
      </h2>

      <!-- 写评论 -->
      <div class="flex gap-3 mb-8">
        <div class="w-10 h-10 bg-surface-dim border border-primary-container flex-shrink-0 flex items-center justify-center slanted">
          <span class="material-symbols-outlined text-primary-container un-slant">person</span>
        </div>
        <div class="flex-grow flex gap-3">
          <input v-model="newComment" type="text" class="flex-grow bg-surface border-2 border-surface-variant text-on-surface py-2.5 px-4 font-body-md focus:outline-none focus:border-tertiary-container transition-all" placeholder="写下你的评论..." @keyup.enter="submitComment" />
          <label class="comment-image-btn">
            <input type="file" accept="image/*" class="hidden" @change="handleCommentImage" />
            <span class="material-symbols-outlined text-base">image</span>
          </label>
          <button @click="submitComment" :disabled="!canComment" class="bg-primary-container text-on-primary-container font-label-mono font-bold uppercase px-6 py-2.5 hover:bg-primary hover:text-on-primary transition-all disabled:opacity-30 disabled:cursor-not-allowed">
            发布
          </button>
        </div>
      </div>
      <div v-if="commentImagePreview" class="comment-preview mb-8 ml-14">
        <img :src="commentImagePreview" alt="" />
        <button @click="clearCommentImage" type="button">
          <span class="material-symbols-outlined text-sm">close</span>
        </button>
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
              <button class="ml-auto text-outline hover:text-error transition-colors" @click="store.deleteComment(post.id, c.id)">
                <span class="material-symbols-outlined text-sm">delete</span>
              </button>
            </div>
            <p class="font-body-md text-on-surface">{{ c.content }}</p>
            <div v-if="c.image || c.imageUrl" class="comment-image">
              <img :src="c.image || c.imageUrl" alt="" />
            </div>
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
import { useRoute, useRouter } from 'vue-router'
import { useCommunityStore } from '@/js/stores/community'
import { fileToDataUrl } from '@/js/utils/imageUpload'

const route = useRoute()
const router = useRouter()
const store = useCommunityStore()
const post = computed(() => store.findById(route.params.id))
const newComment = ref('')
const commentImagePreview = ref('')
const canComment = computed(() => newComment.value.trim() || commentImagePreview.value)
const editing = ref(false)
const editForm = ref({ title: '', content: '', tagsText: '' })

function startEdit() {
  editForm.value = {
    title: post.value.title || '',
    content: post.value.content || '',
    tagsText: (post.value.tags || []).join(', '),
  }
  editing.value = true
}

async function saveEdit() {
  await store.updatePost(post.value.id, {
    title: editForm.value.title,
    content: editForm.value.content,
    tags: editForm.value.tagsText.split(/[,，]/).map(t => t.trim()).filter(Boolean),
  })
  editing.value = false
}

async function removePost() {
  if (!window.confirm('确定删除这个帖子吗？')) return
  await store.deletePost(post.value.id)
  router.push('/community')
}

async function submitComment() {
  if (!canComment.value) return
  await store.addComment(post.value.id, '你', newComment.value, commentImagePreview.value)
  newComment.value = ''
  clearCommentImage()
}

async function handleCommentImage(event) {
  try {
    commentImagePreview.value = await fileToDataUrl(event.target.files?.[0])
  } finally {
    event.target.value = ''
  }
}

function clearCommentImage() {
  commentImagePreview.value = ''
}
</script>

<style scoped>
.comment-image-btn {
  width: 44px;
  min-width: 44px;
  border: 2px solid #333539;
  color: #d0a0ff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}
.comment-image-btn:hover {
  border-color: #8040c0;
  background: rgba(128,64,192,0.14);
}
.comment-preview,
.comment-image {
  position: relative;
  max-width: 360px;
  border: 1px solid rgba(160,80,240,0.22);
  background: #111318;
  overflow: hidden;
}
.comment-preview img,
.comment-image img {
  display: block;
  width: 100%;
  max-height: 220px;
  object-fit: cover;
}
.comment-preview button {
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
.comment-image {
  margin-top: 10px;
}
.detail-action {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #d0a0ff;
  border: 1px solid rgba(160,80,240,0.28);
  padding: 6px 10px;
  font-family: 'JetBrains Mono';
  font-size: 12px;
  transition: all 0.2s;
}
.detail-action:hover {
  background: rgba(160,80,240,0.14);
  border-color: rgba(200,140,255,0.55);
}
.detail-action.danger {
  color: #ffb4ab;
  border-color: rgba(255,180,171,0.25);
}
</style>
