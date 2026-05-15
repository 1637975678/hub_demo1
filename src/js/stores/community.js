import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { COMMUNITY_POSTS } from '@/js/utils/constants'
import { api } from '@/js/api'

export const useCommunityStore = defineStore('community', () => {
  const posts = ref(COMMUNITY_POSTS.map(p => ({
    ...p,
    liked: false,
    favorited: false,
    commentList: [],
    commentCount: p.comments || 0,
  })))
  const page = ref(1)
  const pageSize = ref(5)
  const sort = ref('latest')
  const activeTag = ref('')
  const query = ref('')

  function findById(id) {
    return posts.value.find(p => p.id === Number(id)) || null
  }

  const filteredPosts = computed(() => {
    const q = query.value.trim().toLowerCase()
    return [...posts.value]
      .filter(p => !q || p.title?.toLowerCase().includes(q) || p.content.toLowerCase().includes(q))
      .filter(p => !activeTag.value || p.tags?.includes(activeTag.value))
      .sort((a, b) => {
        if (sort.value === 'likes') return b.likes - a.likes
        if (sort.value === 'comments') return (b.commentCount ?? b.comments ?? 0) - (a.commentCount ?? a.comments ?? 0)
        return b.id - a.id
      })
  })

  const totalPages = computed(() => Math.max(1, Math.ceil(filteredPosts.value.length / pageSize.value)))
  const pagedPosts = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return filteredPosts.value.slice(start, start + pageSize.value)
  })

  async function toggleLike(id) {
    const p = findById(id)
    if (!p) return
    await api.togglePostLike(id)
    p.liked = !p.liked
    p.likes += p.liked ? 1 : -1
  }

  async function toggleFavorite(id) {
    const p = findById(id)
    if (!p) return
    await api.togglePostFavorite(id)
    p.favorited = !p.favorited
  }

  async function updatePost(postId, payload) {
    const p = findById(postId)
    if (!p) return
    const updated = await api.updatePost(postId, payload)
    Object.assign(p, updated)
  }

  async function deletePost(postId) {
    await api.deletePost(postId)
    posts.value = posts.value.filter(p => p.id !== Number(postId))
  }

  async function addComment(postId, author, content, imageUrl = '') {
    const p = findById(postId)
    if (!p || (!content.trim() && !imageUrl)) return
    const comment = await api.addComment(postId, {
      author,
      content,
      imageUrl,
    })
    p.commentList.push(comment)
    p.commentCount += 1
  }

  async function deleteComment(postId, commentId) {
    const p = findById(postId)
    if (!p) return
    await api.deleteComment(commentId)
    p.commentList = p.commentList.filter(c => c.id !== commentId)
    p.commentCount = Math.max(0, p.commentCount - 1)
  }

  async function createPost(author, title, content, imageUrl = '', tags = []) {
    const created = await api.createPost({
      author,
      title: title || '无标题',
      content,
      imageUrl,
      tags,
    })
    const post = {
      ...created,
      liked: false,
      commentList: [],
      commentCount: created.comments || 0,
    }
    posts.value.unshift(post)
  }

  function setPage(nextPage) {
    page.value = Math.min(Math.max(1, nextPage), totalPages.value)
  }

  function setTag(tag) {
    activeTag.value = activeTag.value === tag ? '' : tag
    page.value = 1
  }

  return {
    posts,
    page,
    pageSize,
    sort,
    activeTag,
    query,
    filteredPosts,
    pagedPosts,
    totalPages,
    findById,
    toggleLike,
    toggleFavorite,
    updatePost,
    deletePost,
    addComment,
    deleteComment,
    createPost,
    setPage,
    setTag,
  }
})
