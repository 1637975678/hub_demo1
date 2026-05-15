import { CHARACTERS, COMMUNITY_POSTS, AI_SAMPLE_RESULT } from '@/js/utils/constants'

const delay = (ms = 300) => new Promise(r => setTimeout(r, ms))
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false'
const TOKEN_KEY = 'sf6-hub-token'

function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function setAuthToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: '请求失败' }))
    throw new Error(error.message || `HTTP ${response.status}`)
  }

  if (response.status === 204) return null
  return response.json()
}

async function uploadRequest(path, file, extra = {}) {
  const formData = new FormData()
  formData.append('file', file)
  Object.entries(extra).forEach(([key, value]) => formData.append(key, value))

  const headers = {}
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers,
    body: formData,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: '上传失败' }))
    throw new Error(error.message || `HTTP ${response.status}`)
  }

  return response.json()
}

function normalizeCombo(combo, character) {
  return {
    ...combo,
    characterId: character.id,
    characterName: character.name,
    characterAvatar: character.avatar,
    saCost: combo.saCost ?? (combo.route.includes('SA3') ? 3 : combo.route.includes('SA1') ? 1 : 0),
    videoUrl: combo.videoUrl || '',
    comboText: combo.route,
    createdAt: combo.createdAt || '2026-05-14',
  }
}

function allMockCombos() {
  return CHARACTERS.flatMap(character => character.combos.map(combo => normalizeCombo(combo, character)))
}

function filterCombos(combos, params = {}) {
  const q = (params.q || '').trim().toLowerCase()
  return combos.filter(combo => {
    const matchesQuery = !q || [
      combo.route,
      combo.starter,
      combo.difficulty,
      combo.type,
      combo.characterName,
    ].some(value => String(value).toLowerCase().includes(q))
    const matchesCharacter = !params.characterId || combo.characterId === Number(params.characterId)
    const matchesType = !params.type || combo.type === params.type
    const matchesCorner = params.cornerOnly === undefined || combo.cornerOnly === params.cornerOnly
    return matchesQuery && matchesCharacter && matchesType && matchesCorner
  })
}

async function mockRequest(handler, ms) {
  await delay(ms)
  return handler()
}

function paginate(items, params = {}) {
  const page = Number(params.page || 1)
  const pageSize = Number(params.pageSize || 10)
  const start = (page - 1) * pageSize
  return {
    list: items.slice(start, start + pageSize),
    page,
    pageSize,
    total: items.length,
  }
}

export const api = {
  async getCharacters() {
    if (!USE_MOCK_API) return request('/characters')
    return mockRequest(() => CHARACTERS)
  },

  async getCharacter(id) {
    if (!USE_MOCK_API) return request(`/characters/${id}`)
    return mockRequest(() => CHARACTERS.find(c => c.id === Number(id)) || null)
  },

  async getFrames(characterId) {
    if (!USE_MOCK_API) return request(`/characters/${characterId}/frames`)
    return mockRequest(() => {
      const c = CHARACTERS.find(c => c.id === Number(characterId))
      return c ? c.frames : []
    })
  },

  async getCombos(characterId) {
    if (!USE_MOCK_API) return request(`/characters/${characterId}/combos`)
    return mockRequest(() => {
      const c = CHARACTERS.find(c => c.id === Number(characterId))
      return c ? c.combos.map(combo => normalizeCombo(combo, c)) : []
    })
  },

  async getAllCombos(params = {}) {
    if (!USE_MOCK_API) {
      const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value !== '' && value !== undefined))
      return request(`/combos${query.size ? `?${query}` : ''}`)
    }
    return mockRequest(() => filterCombos(allMockCombos(), params))
  },

  async getCombo(id) {
    if (!USE_MOCK_API) return request(`/combos/${id}`)
    return mockRequest(() => allMockCombos().find(combo => combo.id === Number(id)) || null)
  },

  async getPosts(params = {}) {
    if (!USE_MOCK_API) {
      const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value !== '' && value !== undefined))
      return request(`/posts${query.size ? `?${query}` : ''}`)
    }
    return mockRequest(() => {
      const q = (params.q || '').toLowerCase()
      const tag = params.tag || ''
      const sorted = [...COMMUNITY_POSTS]
        .filter(post => !q || post.title?.toLowerCase().includes(q) || post.content.toLowerCase().includes(q))
        .filter(post => !tag || post.tags?.includes(tag))
        .sort((a, b) => {
          if (params.sort === 'likes') return b.likes - a.likes
          if (params.sort === 'comments') return b.comments - a.comments
          return b.id - a.id
        })
      return paginate(sorted, params)
    })
  },

  async getPostDetail(postId) {
    if (!USE_MOCK_API) return request(`/posts/${postId}`)
    return mockRequest(() => COMMUNITY_POSTS.find(post => post.id === Number(postId)) || null)
  },

  async updatePost(postId, payload) {
    if (!USE_MOCK_API) return request(`/posts/${postId}`, { method: 'PUT', body: payload })
    return mockRequest(() => ({ id: Number(postId), ...payload, updatedAt: new Date().toISOString() }))
  },

  async deletePost(postId) {
    if (!USE_MOCK_API) return request(`/posts/${postId}`, { method: 'DELETE' })
    return mockRequest(() => null)
  },

  async getPostComments(postId, params = {}) {
    if (!USE_MOCK_API) {
      const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value !== '' && value !== undefined))
      return request(`/posts/${postId}/comments${query.size ? `?${query}` : ''}`)
    }
    return mockRequest(() => paginate([], params))
  },

  async createPost(payload) {
    if (!USE_MOCK_API) return request('/posts', { method: 'POST', body: payload })
    return mockRequest(() => ({
      id: Date.now(),
      time: '刚刚',
      likes: 0,
      comments: 0,
      image: payload.imageUrl,
      ...payload,
    }))
  },

  async addComment(postId, payload) {
    if (!USE_MOCK_API) return request(`/posts/${postId}/comments`, { method: 'POST', body: payload })
    return mockRequest(() => ({
      id: Date.now(),
      time: '刚刚',
      image: payload.imageUrl,
      ...payload,
    }))
  },

  async deleteComment(commentId) {
    if (!USE_MOCK_API) return request(`/comments/${commentId}`, { method: 'DELETE' })
    return mockRequest(() => null)
  },

  async togglePostLike(postId) {
    if (!USE_MOCK_API) return request(`/posts/${postId}/like`, { method: 'POST' })
    return mockRequest(() => ({ postId: Number(postId), liked: true }))
  },

  async togglePostFavorite(postId) {
    if (!USE_MOCK_API) return request(`/posts/${postId}/favorite`, { method: 'POST' })
    return mockRequest(() => ({ postId: Number(postId), favorited: true }))
  },

  async getTags() {
    if (!USE_MOCK_API) return request('/tags')
    return mockRequest(() => ['对局', '求助', '绿冲', '赛事', '技巧', '波动拳', '升龙拳'])
  },

  async getUserPublicProfile(userId) {
    if (!USE_MOCK_API) return request(`/users/${userId}`)
    return mockRequest(() => ({
      id: Number(userId),
      username: 'RyuMaster99',
      avatar: '',
      bio: '世界斗士社区玩家',
      mainCharacter: 'RYU',
      createdAt: '2026-05-14',
    }))
  },

  async updateMyProfile(payload) {
    if (!USE_MOCK_API) return request('/me/profile', { method: 'PUT', body: payload })
    return mockRequest(() => ({ ...payload, updatedAt: new Date().toISOString() }))
  },

  async uploadFile(file, usage = 'post') {
    if (!USE_MOCK_API) return uploadRequest('/files', file, { usage })
    return mockRequest(() => ({
      url: URL.createObjectURL(file),
      filename: file.name,
      contentType: file.type,
      usage,
    }))
  },

  async getNotifications(params = {}) {
    if (!USE_MOCK_API) {
      const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value !== '' && value !== undefined))
      return request(`/notifications${query.size ? `?${query}` : ''}`)
    }
    return mockRequest(() => paginate([], params))
  },

  async markNotificationRead(notificationId) {
    if (!USE_MOCK_API) return request(`/notifications/${notificationId}/read`, { method: 'POST' })
    return mockRequest(() => ({ id: Number(notificationId), read: true }))
  },

  async globalSearch(params = {}) {
    if (!USE_MOCK_API) {
      const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value !== '' && value !== undefined))
      return request(`/search${query.size ? `?${query}` : ''}`)
    }
    return mockRequest(() => ({
      posts: COMMUNITY_POSTS.filter(post => !params.q || post.title?.includes(params.q) || post.content.includes(params.q)),
      characters: CHARACTERS.filter(character => !params.q || character.name.includes(params.q)),
      combos: filterCombos(allMockCombos(), { q: params.q }),
    }))
  },

  async getAiRecommend(character, starter) {
    if (!USE_MOCK_API) return request('/ai/combo', { method: 'POST', body: { character, starter } })
    return mockRequest(() => ({ character, starter, ...AI_SAMPLE_RESULT }), 800)
  },

  async login(username, password) {
    if (!USE_MOCK_API) return request('/auth/login', { method: 'POST', body: { username, password } })
    return mockRequest(() => {
      if (!username || !password) throw new Error('请输入斗士 ID 和密码')
      return { username, token: 'mock-jwt-token' }
    }, 500)
  },

  async sendRegisterCode(email) {
    if (!USE_MOCK_API) return request('/auth/send-code', { method: 'POST', body: { email } })
    return mockRequest(() => {
      if (!email || !email.includes('@')) throw new Error('请输入有效邮箱')
      return { message: '验证码已发送', mockCode: '123456' }
    }, 500)
  },

  async register(payload) {
    if (!USE_MOCK_API) return request('/auth/register', { method: 'POST', body: payload })
    return mockRequest(() => {
      if (!payload.username || !payload.email || !payload.code || !payload.password) throw new Error('请完整填写注册信息')
      if (!payload.email.includes('@')) throw new Error('请输入有效邮箱')
      if (payload.code !== '123456') throw new Error('验证码错误，开发环境验证码为 123456')
      return { username: payload.username, email: payload.email, token: 'mock-jwt-token', role: 'user' }
    }, 500)
  },
}
