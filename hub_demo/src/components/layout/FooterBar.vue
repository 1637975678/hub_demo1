<template>
  <footer class="bg-surface-container-highest full-width py-12 relative overflow-hidden border-t-4 border-primary-container/30 z-10 mt-auto">
    <div class="absolute inset-0 grit opacity-20"></div>
    <div class="flex flex-col md:flex-row justify-between items-center px-margin-desktop gap-gutter w-full max-w-[1440px] mx-auto relative z-10">
      <div class="font-display-lg text-headline-lg text-primary italic font-black mb-6 md:mb-0">SF6 HUB</div>
      <nav class="flex flex-wrap justify-center gap-6">
        <a v-for="link in links" :key="link" class="font-label-mono text-label-mono text-outline hover:text-primary transition-colors hover:underline decoration-tertiary-container decoration-2 underline-offset-4 cursor-pointer" href="#">{{ link }}</a>
      </nav>
      <div class="font-label-mono text-label-mono text-outline-variant text-center md:text-right mt-6 md:mt-0">{{ $t('footer.copy') }}</div>
    </div>
  </footer>
</template>

<script setup>
import { useI18nStore } from '@/js/stores/i18n'
const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }

const links = [$t('footer.legal'), $t('footer.privacy'), $t('footer.guide'), $t('footer.credits')]
</script>
