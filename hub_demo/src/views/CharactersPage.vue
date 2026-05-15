<template>
  <div>
    <div class="mb-12 flex flex-col md:flex-row justify-between items-end gap-6 border-b-4 border-surface-container-highest pb-6 relative slanted">
      <div class="un-slant">
        <h1 class="font-headline-xl text-headline-xl text-primary italic uppercase tracking-tighter mb-2 glow-c">{{ $t('chars.title') }}</h1>
        <p class="font-body-lg text-body-lg text-on-surface-variant max-w-xl">{{ $t('chars.desc') }}</p>
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter">
      <CharacterCard v-for="c in store.characters" :key="c.id" :character="c" />
    </div>
  </div>
</template>

<script setup>
import { useI18nStore } from '@/js/stores/i18n'
import { useCharacterStore } from '@/js/stores/characters'
import CharacterCard from '@/components/common/CharacterCard.vue'

const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }
const store = useCharacterStore()
</script>
