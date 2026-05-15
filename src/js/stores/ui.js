import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const showSearch = ref(false)
  const showNotifications = ref(false)

  function openSearch() { showSearch.value = true }
  function closeSearch() { showSearch.value = false }
  function toggleNotifications() { showNotifications.value = !showNotifications.value }
  function closeNotifications() { showNotifications.value = false }

  return { showSearch, showNotifications, openSearch, closeSearch, toggleNotifications, closeNotifications }
})
