import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { api } from '@/js/api'

export const useComboStore = defineStore('combos', () => {
  const combos = ref([])
  const loading = ref(false)
  const error = ref('')
  const filters = ref({
    q: '',
    characterId: '',
    type: '',
    cornerOnly: undefined,
  })

  const filteredCombos = computed(() => {
    const q = filters.value.q.trim().toLowerCase()
    return combos.value.filter(combo => {
      const matchesQuery = !q || [
        combo.route,
        combo.starter,
        combo.difficulty,
        combo.type,
        combo.characterName,
      ].some(value => String(value).toLowerCase().includes(q))
      const matchesCharacter = !filters.value.characterId || combo.characterId === Number(filters.value.characterId)
      const matchesType = !filters.value.type || combo.type === filters.value.type
      const matchesCorner = filters.value.cornerOnly === undefined || combo.cornerOnly === filters.value.cornerOnly
      return matchesQuery && matchesCharacter && matchesType && matchesCorner
    })
  })

  async function loadCombos(params = {}) {
    loading.value = true
    error.value = ''
    try {
      combos.value = await api.getAllCombos(params)
    } catch (e) {
      error.value = e.message || '连招加载失败'
    } finally {
      loading.value = false
    }
  }

  async function findById(id) {
    const cached = combos.value.find(combo => combo.id === Number(id))
    if (cached) return cached
    return api.getCombo(id)
  }

  return { combos, loading, error, filters, filteredCombos, loadCombos, findById }
})
