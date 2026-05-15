<template>
  <div class="flex flex-col gap-12 relative">

    <!-- ID Card -->
    <section v-if="auth.isLoggedIn" class="relative bg-surface-container-low border-2 border-tertiary-container clip-chamfer p-8 md:p-12 overflow-hidden z-10">
      <div class="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-tertiary-container/10 to-transparent -skew-x-[15deg]"></div>
      <div class="relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start">
        <div class="relative shrink-0">
          <div class="w-40 h-40 md:w-48 md:h-48 border-4 border-primary-container overflow-hidden clip-chamfer-reverse glow-y">
            <img src="data:image/webp;base64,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" />
            <div class="absolute bottom-0 right-0 bg-surface-dim px-3 py-1 border-t-2 border-l-2 border-tertiary-container">
              <span class="font-headline-lg text-headline-lg-mobile text-tertiary-container italic">MASTER</span>
            </div>
          </div>
        </div>
        <div class="flex-grow flex flex-col items-center md:items-start text-center md:text-left gap-4">
          <div>
            <h1 class="font-headline-xl text-headline-xl text-primary italic uppercase tracking-tighter">{{ auth.user?.username }}</h1>
            <p class="font-label-mono text-label-mono text-outline-variant">ID: SF6-8492-X</p>
          </div>
          <div class="flex flex-wrap gap-3">
            <span class="bg-surface-dim text-tertiary-container font-label-mono text-label-mono px-3 py-1 border border-tertiary-container slanted">{{ $t('profile.main') }} RYU</span>
            <span class="bg-surface-dim text-primary-container font-label-mono text-label-mono px-3 py-1 border border-primary-container slanted">LP: 45,200</span>
            <span class="bg-surface-dim text-secondary font-label-mono text-label-mono px-3 py-1 border border-secondary slanted">{{ $t('profile.winRate') }} 62%</span>
          </div>
          <p class="font-body-md text-body-md text-on-surface max-w-2xl mt-2">{{ $t('profile.bio') }}</p>
        </div>
        <div class="shrink-0">
          <button @click="openEditProfile" class="bg-surface-variant text-primary font-headline-lg text-body-md italic font-bold uppercase px-6 py-3 slanted hover:bg-surface-bright transition-all border-2 border-outline-variant shadow-[4px_4px_0_rgba(140,60,220,0.4)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] flex items-center gap-2">
            <span class="material-symbols-outlined">edit</span> {{ $t('profile.edit') }}
          </button>
        </div>
      </div>
    </section>

    <!-- Not logged in -->
    <section v-else class="text-center py-20 z-10">
      <span class="material-symbols-outlined text-6xl text-outline-variant mb-4">person_off</span>
      <h1 class="font-headline-xl text-headline-xl text-primary italic mb-4">{{ $t('profile.title') }}</h1>
      <p class="font-body-lg text-on-surface-variant mb-8">{{ $t('profile.signInMsg') }}</p>
      <button @click="auth.openLogin()" class="btn-primary"><span class="un-slant block">{{ $t('profile.signIn') }}</span></button>
    </section>

    <!-- Stats & Badges (logged in) -->
    <template v-if="auth.isLoggedIn">
      <section class="grid grid-cols-1 md:grid-cols-12 gap-gutter relative z-10">
        <div class="col-span-1 md:col-span-8 bg-surface-container border border-surface-variant p-6 relative overflow-hidden">
          <div class="absolute top-0 left-0 bg-secondary-container px-6 py-2 clip-chamfer-reverse -translate-x-2 -translate-y-1">
            <h2 class="font-headline-lg text-headline-lg-mobile text-on-secondary-container italic uppercase">{{ $t('profile.stats') }}</h2>
          </div>
          <div class="mt-12 space-y-5">
            <div>
              <div class="flex justify-between text-label-mono font-label-mono mb-2">
                <span class="text-on-surface">{{ $t('detail.drive') }}</span>
                <span class="text-tertiary-container">88%</span>
              </div>
              <div class="w-full bg-surface-dim h-4 slanted overflow-hidden border border-surface-variant">
                <div class="bg-gradient-to-r from-tertiary-container/50 to-tertiary-container h-full w-[88%] shadow-[0_0_10px_rgba(140,60,220,0.5)]"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-label-mono font-label-mono mb-2">
                <span class="text-on-surface">{{ $t('detail.parry') }}</span>
                <span class="text-secondary">42%</span>
              </div>
              <div class="w-full bg-surface-dim h-4 slanted overflow-hidden border border-surface-variant">
                <div class="bg-gradient-to-r from-secondary/50 to-secondary h-full w-[42%] shadow-[0_0_10px_rgba(180,120,240,0.5)]"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-span-1 md:col-span-4 bg-surface-container border border-surface-variant p-6 relative overflow-hidden">
          <div class="absolute top-0 right-0 bg-primary-container px-6 py-2 slanted translate-x-2 -translate-y-1">
            <h2 class="font-headline-lg text-headline-lg-mobile text-on-primary-container italic uppercase">{{ $t('detail.badges') }}</h2>
          </div>
          <div class="mt-12 grid grid-cols-3 gap-4">
            <div class="aspect-square bg-surface-dim border border-outline-variant flex items-center justify-center hover:border-primary-container transition-colors cursor-pointer slanted group">
              <span class="material-symbols-outlined text-primary-container text-4xl group-hover:scale-110 transition-transform glow-y">local_fire_department</span>
            </div>
            <div class="aspect-square bg-surface-dim border border-outline-variant flex items-center justify-center hover:border-tertiary-container transition-colors cursor-pointer slanted group">
              <span class="material-symbols-outlined text-tertiary-container text-4xl group-hover:scale-110 transition-transform glow-c">sports_martial_arts</span>
            </div>
            <div class="aspect-square bg-surface-dim border border-outline-variant flex items-center justify-center hover:border-secondary transition-colors cursor-pointer slanted group">
              <span class="material-symbols-outlined text-secondary text-4xl group-hover:scale-110 transition-transform glow-m">military_tech</span>
            </div>
            <div v-for="i in 3" :key="'e'+i" class="aspect-square bg-surface-dim/50 border border-surface-variant flex items-center justify-center slanted"></div>
          </div>
        </div>
      </section>

      <!-- Favorites + Activity -->
      <section class="grid grid-cols-1 md:grid-cols-12 gap-gutter relative z-10">
        <div class="col-span-1 md:col-span-6 flex flex-col items-center justify-center gap-4">
          <router-link to="/favorites" class="fav-btn group">
            <span class="material-symbols-outlined text-5xl glow-y">bookmark</span>
            <span class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase">{{ $t('profile.favorites') }}</span>
            <span class="font-label-mono text-xs text-on-surface-variant">{{ $t('profile.favHint') }}</span>
          </router-link>
        </div>
        <div class="col-span-1 md:col-span-6 flex flex-col gap-4">
          <h3 class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase border-l-4 border-primary-container pl-3">{{ $t('profile.recent') }}</h3>
          <div class="relative pl-6 border-l-2 border-surface-variant flex flex-col gap-6 py-2">
            <div class="relative">
              <div class="absolute -left-[31px] top-1 w-4 h-4 bg-surface-dim border-2 border-primary-container rounded-full glow-y"></div>
              <div class="font-label-mono text-label-mono text-outline-variant mb-1">{{ $t('profile.ago2h') }}</div>
              <div class="bg-surface-container p-4 border border-surface-variant hover:border-primary-container/50 transition-colors">
                <p class="font-body-md text-body-md text-on-surface">{{ $t('profile.activity1') }} <span class="text-primary-container font-bold">{{ $t('profile.master') }}</span>。</p>
              </div>
            </div>
            <div class="relative">
              <div class="absolute -left-[31px] top-1 w-4 h-4 bg-surface-dim border-2 border-outline rounded-full"></div>
              <div class="font-label-mono text-label-mono text-outline-variant mb-1">{{ $t('profile.yesterday') }}</div>
              <div class="bg-surface-container p-4 border border-surface-variant hover:border-primary-container/50 transition-colors">
                <p class="font-body-md text-body-md text-on-surface">{{ $t('profile.activity2') }} <span class="text-tertiary-container italic">{{ $t('profile.activity2a') }}</span>{{ $t('profile.guide') }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </template>

    <Teleport to="body">
      <transition name="profile-modal">
        <div v-if="showEdit" class="profile-backdrop" @click.self="showEdit = false">
          <section class="profile-editor">
            <button class="absolute top-4 right-4 text-outline hover:text-primary" @click="showEdit = false">
              <span class="material-symbols-outlined">close</span>
            </button>
            <h2 class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase mb-6 border-l-4 border-primary-container pl-3">编辑资料</h2>
            <label class="avatar-upload mb-5">
              <input type="file" accept="image/*" class="hidden" @change="handleAvatar" />
              <span class="material-symbols-outlined">image</span>
              上传头像
            </label>
            <img v-if="profileForm.avatar" :src="profileForm.avatar" class="profile-avatar-preview" />
            <input v-model="profileForm.username" class="input-sf6 mb-4" placeholder="用户名" />
            <input v-model="profileForm.mainCharacter" class="input-sf6 mb-4" placeholder="主力角色" />
            <textarea v-model="profileForm.bio" class="w-full bg-surface-dim border border-surface-variant text-on-surface p-4 font-body-md focus:border-secondary-container focus:ring-1 focus:ring-secondary-container focus:outline-none transition-colors resize-none h-28 mb-5" placeholder="个人简介"></textarea>
            <button class="btn-primary w-full" @click="saveProfile"><span class="un-slant block">保存资料</span></button>
          </section>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { api } from '@/js/api'
import { useAuthStore } from '@/js/stores/auth'
import { useCharacterStore } from '@/js/stores/characters'
import { useI18nStore } from '@/js/stores/i18n'
import { fileToDataUrl } from '@/js/utils/imageUpload'

const auth = useAuthStore()
const store = useCharacterStore()
const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }
const showEdit = ref(false)
const profileForm = ref({ username: '', avatar: '', bio: '', mainCharacter: 'RYU' })

function openEditProfile() {
  profileForm.value = {
    username: auth.user?.username || '',
    avatar: auth.user?.avatar || '',
    bio: auth.user?.bio || '',
    mainCharacter: auth.user?.mainCharacter || 'RYU',
  }
  showEdit.value = true
}

async function handleAvatar(event) {
  const file = event.target.files?.[0]
  if (!file) return
  profileForm.value.avatar = await fileToDataUrl(file)
  await api.uploadFile(file, 'avatar')
  event.target.value = ''
}

async function saveProfile() {
  const saved = await api.updateMyProfile(profileForm.value)
  auth.updateUser(saved)
  showEdit.value = false
}
</script>

<style scoped>
.fav-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 40px 48px;
  background: rgba(160, 80, 240, 0.06);
  border: 1px solid rgba(160, 80, 240, 0.2);
  text-decoration: none;
  transition: all 0.3s;
}
.fav-btn:hover {
  background: rgba(160, 80, 240, 0.15);
  border-color: rgba(200, 140, 255, 0.5);
  box-shadow: 0 0 32px rgba(140, 60, 220, 0.25);
  transform: translateY(-2px);
}
.profile-backdrop {
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(17,19,24,0.82);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.profile-editor {
  position: relative;
  width: min(520px, 100%);
  background: rgba(30,32,36,0.98);
  border: 1px solid rgba(160,80,240,0.25);
  padding: 28px;
}
.avatar-upload {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #d0a0ff;
  border: 1px solid rgba(160,80,240,0.35);
  padding: 8px 12px;
  font-family: 'JetBrains Mono';
  font-size: 12px;
  cursor: pointer;
}
.profile-avatar-preview {
  width: 96px;
  height: 96px;
  object-fit: cover;
  border: 2px solid #9040d0;
  margin-bottom: 16px;
}
.profile-modal-enter-active,
.profile-modal-leave-active { transition: opacity 0.2s ease; }
.profile-modal-enter-from,
.profile-modal-leave-to { opacity: 0; }
</style>
