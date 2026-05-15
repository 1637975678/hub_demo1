import { defineStore } from 'pinia'
import { ref } from 'vue'
import { COMMUNITY_POSTS } from '@/js/utils/constants'

export const useCommunityStore = defineStore('community', () => {
  const posts = ref(COMMUNITY_POSTS.map(p => ({
    ...p,
    liked: false,
    comments: p.comments || 0,
    commentList: [],
  })))

  function findById(id) {
    return posts.value.find(p => p.id === Number(id)) || null
  }

  function toggleLike(id) {
    const p = findById(id)
    if (!p) return
    p.liked = !p.liked
    p.likes += p.liked ? 1 : -1
  }

  function addComment(postId, author, content) {
    const p = findById(postId)
    if (!p || !content.trim()) return
    p.commentList.push({
      id: Date.now(),
      author,
      content,
      time: '刚刚',
    })
    p.comments = p.commentList.length
  }

  function createPost(author, title, content) {
    const post = {
      id: Date.now(),
      author,
      time: '刚刚',
      title: title || '无标题',
      content,
      likes: 0,
      comments: 0,
      liked: false,
      commentList: [],
    }
    posts.value.unshift(post)
  }

  return { posts, findById, toggleLike, addComment, createPost }
})
