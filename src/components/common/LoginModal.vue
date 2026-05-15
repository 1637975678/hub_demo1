<template>
  <Teleport to="body">
    <transition name="modal">
      <div v-if="auth.showLogin" class="fixed inset-0 z-[100] flex items-center justify-center bg-surface-dim/80" @click.self="auth.closeLogin()">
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
            <h2 class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase mb-1 border-l-4 border-primary-container pl-3">{{ mode === 'login' ? $t('login.title') : $t('login.register') }}</h2>
            <p class="font-label-mono text-label-mono text-on-surface-variant mb-8 ml-3">{{ $t('login.subtitle') }}</p>
            <form class="space-y-5" @submit.prevent="handleSubmit">
              <div v-if="mode === 'register'">
                <label class="font-label-mono text-label-mono text-on-surface-variant uppercase block mb-2 tracking-wider">{{ $t('login.username') }}</label>
                <input v-model="form.username" type="text" class="input-sf6" :placeholder="$t('login.usernamePlaceholder')" />
              </div>
              <div v-if="mode === 'login'">
                <label class="font-label-mono text-label-mono text-on-surface-variant uppercase block mb-2 tracking-wider">{{ $t('login.id') }}</label>
                <input v-model="form.username" type="text" class="input-sf6" :placeholder="$t('login.idPlaceholder')" />
              </div>
              <div v-else>
                <label class="font-label-mono text-label-mono text-on-surface-variant uppercase block mb-2 tracking-wider">{{ $t('login.email') }}</label>
                <div class="flex gap-3">
                  <input v-model="form.email" type="email" class="input-sf6 flex-1" :placeholder="$t('login.emailPlaceholder')" />
                  <button type="button" class="code-btn" :disabled="codeSending || codeCooldown > 0 || !form.email.trim()" @click="sendCode">
                    {{ codeCooldown > 0 ? `${codeCooldown}s` : $t('login.sendCode') }}
                  </button>
                </div>
              </div>
              <div v-if="mode === 'register'">
                <label class="font-label-mono text-label-mono text-on-surface-variant uppercase block mb-2 tracking-wider">{{ $t('login.code') }}</label>
                <input v-model="form.code" type="text" inputmode="numeric" maxlength="6" class="input-sf6" :placeholder="$t('login.codePlaceholder')" />
              </div>
              <div>
                <label class="font-label-mono text-label-mono text-on-surface-variant uppercase block mb-2 tracking-wider">{{ $t('login.pw') }}</label>
                <input v-model="form.password" type="password" class="input-sf6" placeholder="········" />
              </div>
              <button type="submit" class="w-full bg-primary-container text-on-primary-container font-display-lg text-body-md italic font-bold uppercase py-3.5 mt-4 slanted hover:bg-primary hover:text-on-primary hover:shadow-[4px_4px_0_rgba(140,60,220,0.8)] hover:-translate-y-0.5 transition-all duration-200">
                <span class="un-slant block">{{ mode === 'login' ? $t('login.submit') : $t('login.registerSubmit') }}</span>
              </button>
            </form>
            <p v-if="error" class="font-label-mono text-xs text-error text-center mt-4">{{ $t('login.error') }}</p>
            <p v-if="notice" class="font-label-mono text-xs text-tertiary-container text-center mt-4">{{ notice }}</p>
            <button class="font-label-mono text-xs text-tertiary-container hover:underline block mx-auto mt-4" @click="toggleMode">
              {{ mode === 'login' ? $t('login.toRegister') : $t('login.toLogin') }}
            </button>
            <p class="font-label-mono text-[11px] text-outline-variant text-center mt-6">CAPCOM CO., LTD.</p>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
import { onUnmounted, ref, watch } from 'vue'
import { useAuthStore } from '@/js/stores/auth'
import { useI18nStore } from '@/js/stores/i18n'
import { api } from '@/js/api'

const auth = useAuthStore()
const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }

const error = ref('')
const notice = ref('')
const form = ref({ username: '', email: '', code: '', password: '' })
const mode = ref('login')
const codeSending = ref(false)
const codeCooldown = ref(0)
let cooldownTimer = null

async function handleSubmit() {
  try {
    error.value = ''
    const user = mode.value === 'login'
      ? await api.login(form.value.username, form.value.password)
      : await api.register({
        username: form.value.username,
        email: form.value.email,
        code: form.value.code,
        password: form.value.password,
      })
    auth.login(user)
    auth.closeLogin()
    resetForm()
  } catch (e) {
    error.value = e.message
  }
}

async function sendCode() {
  try {
    error.value = ''
    notice.value = ''
    codeSending.value = true
    await api.sendRegisterCode(form.value.email)
    notice.value = $t('login.codeSent')
    startCooldown()
  } catch (e) {
    error.value = e.message
  } finally {
    codeSending.value = false
  }
}

function startCooldown() {
  codeCooldown.value = 60
  clearInterval(cooldownTimer)
  cooldownTimer = setInterval(() => {
    codeCooldown.value -= 1
    if (codeCooldown.value <= 0) clearInterval(cooldownTimer)
  }, 1000)
}

function resetForm() {
  form.value = { username: '', email: '', code: '', password: '' }
  notice.value = ''
}

function toggleMode() {
  mode.value = mode.value === 'login' ? 'register' : 'login'
  error.value = ''
  notice.value = ''
}

watch(() => auth.showLogin, (v) => {
  if (v) { error.value = ''; resetForm(); mode.value = 'login' }
  document.body.style.overflow = v ? 'hidden' : ''
})

onUnmounted(() => clearInterval(cooldownTimer))
</script>

<style scoped>
.login-glass {
  position: relative;
  width: 100%;
  max-width: 28rem;
  margin: 0 1rem;
  background: rgba(20, 10, 40, 0.45);
  backdrop-filter: blur(12px) saturate(150%);
  -webkit-backdrop-filter: blur(12px) saturate(150%);
  transform: translateZ(0);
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

.code-btn {
  min-width: 112px;
  border: 1px solid rgba(180, 120, 255, 0.35);
  color: #f0e0ff;
  font-family: 'JetBrains Mono';
  font-size: 12px;
  padding: 0 12px;
  transform: skewX(-4deg);
  transition: all 0.2s;
}
.code-btn:hover:not(:disabled) {
  background: rgba(160, 80, 240, 0.18);
  border-color: rgba(200, 140, 255, 0.65);
}
.code-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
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
