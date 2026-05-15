<template>
  <header class="topnav" :class="{ 'topnav-shrunk': scrolled }">
    <div class="topnav-inner">
      <router-link to="/" class="topnav-logo">
        <span class="logo-text">{{ $t('nav.logo') }}</span>
      </router-link>

      <nav class="topnav-links">
        <router-link :class="[$route.name==='Home'?'topnav-link active':'topnav-link']" to="/">{{ $t('nav.home') }}</router-link>
        <router-link :class="[$route.name==='Characters'||$route.name==='CharacterDetail'?'topnav-link active':'topnav-link']" to="/characters">{{ $t('nav.characters') }}</router-link>
        <router-link :class="[$route.name==='Combos'||$route.name==='ComboDetail'?'topnav-link active':'topnav-link']" to="/combos">{{ $t('nav.combos') }}</router-link>
        <router-link :class="[$route.name==='Community'?'topnav-link active':'topnav-link']" to="/community">{{ $t('nav.community') }}</router-link>
        <router-link :class="[$route.name==='AiRecommend'?'topnav-link active':'topnav-link']" to="/ai-recommend">{{ $t('nav.ai') }}</router-link>
        <router-link :class="[$route.name==='Profile'?'topnav-link active':'topnav-link']" to="/profile">{{ $t('nav.profile') }}</router-link>
      </nav>

      <div class="topnav-actions">
        <button class="topnav-icon-btn" title="搜索" @click="ui.openSearch()">
          <span class="material-symbols-outlined">search</span>
        </button>
        <button v-if="auth.isLoggedIn" class="topnav-icon-btn" title="通知" @click="ui.toggleNotifications()">
          <span class="material-symbols-outlined">notifications</span>
        </button>
        <button v-if="!auth.isLoggedIn" @click="auth.openLogin()" class="topnav-btn">
          {{ $t('nav.login') }}
        </button>
        <button v-else @click="auth.logout()" class="topnav-user">
          {{ auth.user?.username }}
        </button>
      </div>
    </div>

    <!-- 顶部紫色光晕 -->
    <div class="topnav-aura topnav-aura-top-down"></div>
    <div class="topnav-aura topnav-aura-top-line"></div>
    <!-- 底部紫色光晕 -->
    <div class="topnav-aura topnav-aura-up"></div>
    <div class="topnav-aura topnav-aura-line"></div>
    <div class="topnav-aura topnav-aura-down"></div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/js/stores/auth'
import { useI18nStore } from '@/js/stores/i18n'
import { useUiStore } from '@/js/stores/ui'

const auth = useAuthStore()
const i18n = useI18nStore()
const ui = useUiStore()
const scrolled = ref(false)

function $t(key) { return i18n.t(key) }

function onScroll() { scrolled.value = window.scrollY > 60 }

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.topnav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  height: 72px;
  background: transparent;
  transition: height 0.35s ease;
}
.topnav-shrunk { height: 52px; }

.topnav-inner {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 0 64px;
  height: 100%;
  max-width: 1440px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
  transition: padding 0.35s ease;
}

.logo-text {
  font-family: Anybody;
  font-size: 28px;
  font-weight: 900;
  font-style: italic;
  color: #d0a0ff;
  text-transform: uppercase;
  filter: drop-shadow(0 0 8px rgba(160,80,240,0.6));
  transition: font-size 0.35s ease;
}
.topnav-shrunk .logo-text { font-size: 22px; }

.topnav-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 36px;
  transition: gap 0.35s ease;
}
.topnav-shrunk .topnav-links { gap: 28px; }

.topnav-link {
  font-family: 'JetBrains Mono';
  font-size: 14px;
  color: rgba(255,255,255,0.55);
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  transition: color 0.3s;
}
.topnav-link:hover { color: #d4a0ff; text-shadow: 0 0 8px rgba(160,80,240,0.4); }
.topnav-link.active {
  color: #d4a0ff;
  text-shadow: 0 0 8px rgba(160,80,240,0.5);
}

.topnav-actions { display: flex; align-items: center; justify-content: flex-end; gap: 12px; transition: gap 0.35s ease; }

.topnav-btn {
  font-family: Anybody;
  font-size: 16px;
  font-weight: 800;
  font-style: italic;
  color: #fff;
  text-transform: uppercase;
  background: transparent;
  border: 1px solid rgba(180, 120, 255, 0.3);
  padding: 6px 22px;
  transform: skewX(-8deg);
  cursor: pointer;
  transition: all 0.3s;
}
.topnav-btn:hover {
  background: rgba(160, 80, 240, 0.2);
  border-color: rgba(200, 140, 255, 0.6);
  box-shadow: 0 0 16px rgba(140, 60, 220, 0.3);
}

.topnav-user {
  font-family: 'JetBrains Mono';
  font-size: 13px;
  color: rgba(255,255,255,0.7);
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.3s;
}
.topnav-user:hover { color: #ffb4ab; }

.topnav-icon-btn {
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,0.62);
  border: 1px solid rgba(180,120,255,0.18);
  transition: all 0.25s;
}
.topnav-icon-btn:hover {
  color: #d4a0ff;
  border-color: rgba(200,140,255,0.5);
  background: rgba(160,80,240,0.14);
}

/* 紫色光晕 */
.topnav-aura {
  position: absolute;
  left: 0;
  right: 0;
  pointer-events: none;
  z-index: 0;
}
.topnav-aura-top-down {
  top: 0;
  height: 48px;
  background: linear-gradient(to bottom,
    rgba(160, 80, 240, 0.4) 0%,
    rgba(130, 50, 220, 0.2) 15%,
    rgba(100, 30, 200, 0.08) 40%,
    rgba(80, 20, 160, 0.02) 70%,
    transparent 100%
  );
}
.topnav-aura-top-line {
  top: 0;
  height: 1px;
  background: rgba(200, 140, 255, 0.7);
  box-shadow: 0 0 4px rgba(180, 120, 240, 0.6), 0 0 2px rgba(200, 150, 255, 0.5);
}
.topnav-aura-up {
  bottom: 0;
  height: 72px;
  background: linear-gradient(to top,
    rgba(160, 80, 240, 0.55) 0%,
    rgba(130, 50, 220, 0.3) 15%,
    rgba(100, 30, 200, 0.12) 40%,
    rgba(80, 20, 160, 0.03) 70%,
    transparent 100%
  );
}
.topnav-aura-line {
  bottom: 0;
  height: 1px;
  background: #d0a0ff;
  box-shadow: 0 0 6px rgba(200, 140, 255, 0.9), 0 0 2px rgba(220, 180, 255, 0.8);
}
.topnav-aura-down {
  bottom: -48px;
  height: 48px;
  background: linear-gradient(to bottom,
    rgba(160, 80, 240, 0.55) 0%,
    rgba(130, 50, 220, 0.25) 20%,
    rgba(100, 30, 200, 0.08) 50%,
    transparent 100%
  );
}
</style>
