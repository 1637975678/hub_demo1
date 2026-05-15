import { CHARACTERS, COMBO_STARTERS, AI_SAMPLE_RESULT } from '@/js/utils/constants'

const delay = (ms = 300) => new Promise(r => setTimeout(r, ms))

export const api = {
  async getCharacters() {
    await delay()
    return CHARACTERS
  },

  async getCharacter(id) {
    await delay()
    return CHARACTERS.find(c => c.id === id) || null
  },

  async getFrames(characterId) {
    await delay()
    const c = CHARACTERS.find(c => c.id === characterId)
    return c ? c.frames : []
  },

  async getCombos(characterId) {
    await delay()
    const c = CHARACTERS.find(c => c.id === characterId)
    return c ? c.combos : []
  },

  async getAiRecommend(character, starter) {
    await delay(800)
    return { character, starter, ...AI_SAMPLE_RESULT }
  },

  async login(username, password) {
    await delay(500)
    if (!username || !password) throw new Error('请输入斗士 ID 和密码')
    return { username, token: 'mock-jwt-token' }
  },
}
