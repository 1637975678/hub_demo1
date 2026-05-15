import { defineStore } from 'pinia'
import { ref } from 'vue'
import { CHARACTERS } from '@/js/utils/constants'

export const useCharacterStore = defineStore('characters', () => {
  const characters = ref(CHARACTERS)

  function findById(id) {
    return characters.value.find(c => c.id === Number(id)) || null
  }

  return { characters, findById }
})
