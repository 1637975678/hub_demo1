import { defineStore } from 'pinia'
import { ref } from 'vue'
import { setAuthToken } from '@/js/api'

export const useAuthStore = defineStore('auth', () => {
  const isLoggedIn = ref(false)
  const user = ref(null)
  const showLogin = ref(false)

  function login(payload) {
    const username = typeof payload === 'string' ? payload : payload.username
    if (typeof payload === 'object') setAuthToken(payload.token)
    user.value = { username, avatar: payload.avatar || null }
    isLoggedIn.value = true
  }

  function logout() {
    user.value = null
    isLoggedIn.value = false
    setAuthToken('')
  }

  function updateUser(payload) {
    user.value = { ...(user.value || {}), ...payload }
  }

  function openLogin() { showLogin.value = true }
  function closeLogin() { showLogin.value = false }

  return { isLoggedIn, user, showLogin, login, logout, updateUser, openLogin, closeLogin }
})
