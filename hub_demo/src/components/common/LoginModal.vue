<template>
  <Teleport to="body">
    <transition name="modal">
      <div v-if="auth.showLogin" class="fixed inset-0 z-[100] flex items-center justify-center bg-surface-dim/80 backdrop-blur-sm" @click.self="auth.closeLogin()">
        <!-- 紫透玻璃弹窗 -->
        <div class="login-glass">
          <!-- 顶部光晕 -->
          <div class="login-aura login-aura-top-down"></div>
          <div class="login-aura login-aura-top-line"></div>
          <!-- 底部光晕 -->
          <div class="login-aura login-aura-bot-up"></div>
          <div class="login-aura login-aura-bot-line"></div>
          <div class="login-aura login-aura-bot-down"></div>

          <button @click="auth.closeLogin()" class="absolute top-4 right-4 z-20 text-on-surface-variant hover:text-primary transition-colors">
            <span class="material-symbols-outlined">close</span>
          </button>

          <div class="relative z-10 p-8 pt-12">
            <h2 class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase mb-1 border-l-4 border-primary-container pl-3">{{ $t('login.title') }}</h2>
            <p class="font-label-mono text-label-mono text-on-surface-variant mb-8 ml-3">{{ $t('login.subtitle') }}</p>
            <form class="space-y-5" @submit.prevent="handleLogin">
              <div>
                <label class="font-label-mono text-label-mono text-on-surface-variant uppercase block mb-2 tracking-wider">{{ $t('login.id') }}</label>
                <input v-model="form.username" type="text" class="input-sf6" :placeholder="$t('login.idPlaceholder')" />
              </div>
              <div>
                <label class="font-label-mono text-label-mono text-on-surface-variant uppercase block mb-2 tracking-wider">{{ $t('login.pw') }}</label>
                <input v-model="form.password" type="password" class="input-sf6" placeholder="········" />
              </div>
              <button type="submit" class="w-full bg-primary-container text-on-primary-container font-display-lg text-body-md italic font-bold uppercase py-3.5 mt-4 slanted hover:bg-primary hover:text-on-primary hover:shadow-[4px_4px_0_rgba(140,60,220,0.8)] hover:-translate-y-0.5 transition-all duration-200">
                <span class="un-slant block">{{ $t('login.submit') }}</span>
              </button>
            </form>
            <p v-if="error" class="font-label-mono text-xs text-error text-center mt-4">{{ $t('login.error') }}</p>
            <p class="font-label-mono text-[11px] text-outline-variant text-center mt-6">CAPCOM CO., LTD.</p>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useAuthStore } from '@/js/stores/auth'
import { useI18nStore } from '@/js/stores/i18n'
import { api } from '@/js/api'

const auth = useAuthStore()
const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }

const error = ref('')
const form = ref({ username: '', password: '' })

async function handleLogin() {
  try {
    error.value = ''
    const user = await api.login(form.value.username, form.value.password)
    auth.login(user.username)
    auth.closeLogin()
    form.value = { username: '', password: '' }
  } catch (e) {
    error.value = e.message
  }
}

watch(() => auth.showLogin, (v) => {
  if (v) { error.value = ''; form.value = { username: '', password: '' } }
  document.body.style.overflow = v ? 'hidden' : ''
})
</script>

<style scoped>
.login-glass {
  position: relative;
  width: 100%;
  max-width: 28rem;
  margin: 0 1rem;
  background: rgba(20, 10, 40, 0.45);
  backdrop-filter: blur(24px) saturate(150%);
  -webkit-backdrop-filter: blur(24px) saturate(150%);
  border: 1px solid rgba(160, 80, 240, 0.15);
  overflow: visible;
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%);
}

/* 光晕 */
.login-aura {
  position: absolute;
  left: 0;
  right: 0;
  pointer-events: none;
  z-index: 0;
}
.login-aura-top-down {
  top: 0;
  height: 36px;
  background: linear-gradient(to bottom,
    rgba(160, 80, 240, 0.3) 0%,
    rgba(130, 50, 220, 0.12) 20%,
    rgba(100, 30, 200, 0.04) 50%,
    transparent 100%
  );
}
.login-aura-top-line {
  top: 0;
  height: 1px;
  background: rgba(200, 140, 255, 0.6);
  box-shadow: 0 0 4px rgba(180, 120, 240, 0.5), 0 0 2px rgba(200, 150, 255, 0.4);
}
.login-aura-bot-up {
  bottom: 0;
  height: 48px;
  background: linear-gradient(to top,
    rgba(160, 80, 240, 0.4) 0%,
    rgba(130, 50, 220, 0.18) 20%,
    rgba(100, 30, 200, 0.06) 50%,
    transparent 100%
  );
}
.login-aura-bot-line {
  bottom: 0;
  height: 1px;
  background: #d0a0ff;
  box-shadow: 0 0 6px rgba(200, 140, 255, 0.8), 0 0 2px rgba(220, 180, 255, 0.6);
}
.login-aura-bot-down {
  bottom: -36px;
  height: 36px;
  background: linear-gradient(to bottom,
    rgba(160, 80, 240, 0.4) 0%,
    rgba(130, 50, 220, 0.18) 20%,
    rgba(100, 30, 200, 0.06) 50%,
    transparent 100%
  );
}

.modal-enter-active { transition: opacity 0.3s ease; }
.modal-enter-active > div { transition: transform 0.3s ease; }
.modal-leave-active { transition: opacity 0.2s ease; }
.modal-leave-active > div { transition: transform 0.2s ease; }
.modal-enter-from { opacity: 0; }
.modal-enter-from > div { transform: scale(0.95) translateY(16px); }
.modal-leave-to { opacity: 0; }
.modal-leave-to > div { transform: scale(0.95) translateY(8px); }
</style>
