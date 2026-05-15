<template>
  <div class="relative min-h-screen flex flex-col bg-background text-on-background">
    <div class="fixed inset-0 grit z-0"></div>
    <div class="fixed inset-0 pointer-events-none z-0">
      <div class="side-glow side-left"></div>
      <div class="side-glow side-right"></div>
    </div>
    <TopNav />
    <main class="flex-grow relative z-10 px-margin-mobile md:px-margin-desktop w-full max-w-[1440px] mx-auto pt-[88px] pb-12">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <FooterBar />
    <LoginModal />
    <SearchOverlay />
    <NotificationPanel />
  </div>
</template>

<script setup>
import TopNav from '@/components/layout/TopNav.vue'
import FooterBar from '@/components/layout/FooterBar.vue'
import LoginModal from '@/components/common/LoginModal.vue'
import SearchOverlay from '@/components/common/SearchOverlay.vue'
import NotificationPanel from '@/components/common/NotificationPanel.vue'
</script>

<style>
.page-enter-active, .page-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.page-enter-from { opacity: 0; transform: translateY(12px); }
.page-leave-to { opacity: 0; transform: translateY(-12px); }

.side-glow {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 50%;
}
.side-left {
  left: 0;
  background: linear-gradient(to right,
    rgba(160, 80, 240, 0.18) 0%,
    rgba(130, 50, 220, 0.1) 20%,
    rgba(100, 30, 200, 0.05) 45%,
    rgba(80, 20, 160, 0.02) 70%,
    transparent 100%
  );
}
.side-right {
  right: 0;
  background: linear-gradient(to left,
    rgba(160, 80, 240, 0.18) 0%,
    rgba(130, 50, 220, 0.1) 20%,
    rgba(100, 30, 200, 0.05) 45%,
    rgba(80, 20, 160, 0.02) 70%,
    transparent 100%
  );
}
</style>
