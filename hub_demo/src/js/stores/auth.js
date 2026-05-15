import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const isLoggedIn = ref(false)
  const user = ref(null)
  const showLogin = ref(false)

  function login(username) {
    user.value = { username, avatar: null }
    isLoggedIn.value = true
  }

  function logout() {
    user.value = null
    isLoggedIn.value = false
  }

  function openLogin() { showLogin.value = true }
  function closeLogin() { showLogin.value = false }

  return { isLoggedIn, user, showLogin, login, logout, openLogin, closeLogin }
})
