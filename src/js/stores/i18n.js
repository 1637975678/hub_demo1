import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ZH, EN } from '@/js/utils/translations'

export const useI18nStore = defineStore('i18n', () => {
  const locale = ref('zh')

  function t(key) {
    return (locale.value === 'zh' ? ZH : EN)[key] || key
  }

  function toggle() {
    locale.value = locale.value === 'zh' ? 'en' : 'zh'
  }

  return { locale, t, toggle }
})
