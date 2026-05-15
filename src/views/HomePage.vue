<template>
  <div>
    <!-- ====== 轮播图 ====== -->
    <section class="carousel-section mb-16">
      <div class="carousel-viewport" @mouseenter="pauseCarousel" @mouseleave="resumeCarousel">
        <div class="carousel-track" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
          <div v-for="(s, i) in CAROUSEL_SLIDES" :key="i"
            class="carousel-slide"
            :style="{ background: s.bg }"
          >
            <div class="carousel-content">
              <span class="carousel-tag" :style="{ background: s.color }">{{ s.tag }}</span>
              <h1 class="carousel-title">{{ s.title }}</h1>
              <p class="carousel-sub">{{ $t('home.hero') }}</p>
            </div>
            <div class="carousel-glow" :style="{ background: `radial-gradient(ellipse at center, ${s.color}22, transparent 70%)` }"></div>
          </div>
        </div>

        <!-- 左右箭头 -->
        <button class="carousel-arrow carousel-arrow-left" @click="prevSlide">
          <span class="material-symbols-outlined">chevron_left</span>
        </button>
        <button class="carousel-arrow carousel-arrow-right" @click="nextSlide">
          <span class="material-symbols-outlined">chevron_right</span>
        </button>

        <!-- 指示点 -->
        <div class="carousel-dots">
          <button v-for="(s, i) in CAROUSEL_SLIDES" :key="i"
            :class="['carousel-dot', { active: i === currentSlide }]"
            @click="goToSlide(i)"
          ></button>
        </div>
      </div>
    </section>

    <!-- ====== 全站搜索 ====== -->
    <section class="home-search mb-16">
      <span class="material-symbols-outlined text-tertiary-container">search</span>
      <input v-model="searchQuery" type="text" :placeholder="$t('home.searchPlaceholder')" @keyup.enter="submitSearch" />
      <button @click="submitSearch">
        <span class="material-symbols-outlined">arrow_forward</span>
      </button>
    </section>

    <!-- ====== 资讯速递 ====== -->
    <section class="mb-16">
      <div class="flex justify-between items-end mb-8 border-b-2 border-surface-variant pb-4 slanted">
        <div class="un-slant">
          <h2 class="font-headline-xl text-headline-xl text-primary italic uppercase glow-y">{{ $t('home.news') }}</h2>
        </div>
        <span class="un-slant font-label-mono text-label-mono text-tertiary-container">{{ $t('home.latest') }}</span>
      </div>

      <div class="news-grid">
        <router-link v-for="n in NEWS_ITEMS" :key="n.id" :to="`/news/${n.id}`" class="news-card group">
          <div class="news-card-inner">
            <div class="flex justify-between items-start mb-3">
              <span :class="['news-tag', n.tagColor]">{{ n.tag }}</span>
              <span class="news-time font-label-mono">{{ n.time }}</span>
            </div>
            <h3 class="news-title">{{ n.title }}</h3>
            <p class="news-summary">{{ n.summary }}</p>
            <span class="news-link font-label-mono">{{ $t('home.readMore') }}</span>
          </div>
          <div class="news-card-glow"></div>
        </router-link>
      </div>
    </section>

    <!-- ====== 热门角色 ====== -->
    <section class="mb-16">
      <div class="flex justify-between items-end mb-8 border-b-2 border-surface-variant pb-4 slanted">
        <div class="un-slant">
          <h2 class="font-headline-xl text-headline-xl text-primary italic uppercase glow-c">{{ $t('home.hotChars') }}</h2>
        </div>
        <router-link to="/characters" class="un-slant font-label-mono text-label-mono text-tertiary-container hover:underline">{{ $t('home.viewAll') }}</router-link>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
        <CharacterCard v-for="c in hotCharacters" :key="c.id" :character="c" />
      </div>
    </section>

    <!-- ====== 热门连招 ====== -->
    <section class="mb-16">
      <div class="flex justify-between items-end mb-8 border-b-2 border-surface-variant pb-4 slanted">
        <div class="un-slant">
          <h2 class="font-headline-xl text-headline-xl text-primary italic uppercase glow-y">{{ $t('home.hotCombos') }}</h2>
        </div>
        <router-link to="/combos" class="un-slant font-label-mono text-label-mono text-tertiary-container hover:underline">{{ $t('home.viewAll') }}</router-link>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
        <router-link v-for="combo in hotCombos" :key="combo.id" :to="`/combos/${combo.id}`" class="block">
          <ComboResultCard :combo="combo" />
        </router-link>
      </div>
    </section>

    <!-- ====== 社区帖子 ====== -->
    <section class="mb-16">
      <div class="flex justify-between items-end mb-8 border-b-2 border-surface-variant pb-4 slanted">
        <div class="un-slant">
          <h2 class="font-headline-xl text-headline-xl text-primary italic uppercase glow-c">{{ $t('nav.community') }}</h2>
        </div>
        <router-link to="/community" class="un-slant font-label-mono text-label-mono text-tertiary-container hover:underline">{{ $t('home.viewAll') }}</router-link>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
        <router-link v-for="post in hotPosts" :key="post.id" :to="`/community/${post.id}`" class="block">
          <PostCard :post="post" />
        </router-link>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCharacterStore } from '@/js/stores/characters'
import { CAROUSEL_SLIDES, NEWS_ITEMS } from '@/js/utils/constants'
import { useI18nStore } from '@/js/stores/i18n'
import { useComboStore } from '@/js/stores/combos'
import { useCommunityStore } from '@/js/stores/community'
import CharacterCard from '@/components/common/CharacterCard.vue'
import ComboResultCard from '@/components/common/ComboResultCard.vue'
import PostCard from '@/components/common/PostCard.vue'

const i18n = useI18nStore()
function $t(key) { return i18n.t(key) }
const router = useRouter()
const store = useCharacterStore()
const comboStore = useComboStore()
const communityStore = useCommunityStore()
const searchQuery = ref('')
const hotCharacters = computed(() => store.characters.slice(0, 4))
const hotCombos = computed(() => comboStore.combos.slice(0, 2))
const hotPosts = computed(() => communityStore.posts.slice(0, 2))

// 轮播
const currentSlide = ref(0)
let timer = null

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % CAROUSEL_SLIDES.length
}
function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length
}
function goToSlide(i) { currentSlide.value = i }
function pauseCarousel() { clearInterval(timer) }
function resumeCarousel() { startCarousel() }
function startCarousel() {
  clearInterval(timer)
  timer = setInterval(nextSlide, 4000)
}

function submitSearch() {
  const q = searchQuery.value.trim()
  if (!q) return
  comboStore.filters.q = q
  router.push({ path: '/combos', query: { q } })
}

onMounted(() => {
  startCarousel()
  if (!comboStore.combos.length) comboStore.loadCombos()
})
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
/* ====== 轮播 ====== */
.carousel-section { margin-top: -24px; }

.carousel-viewport {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(160, 80, 240, 0.15);
  clip-path: polygon(0 0, 100% 0, 98% 100%, 2% 100%);
}

.carousel-track {
  display: flex;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.carousel-slide {
  flex: 0 0 100%;
  min-height: 360px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.carousel-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 48px;
}

.carousel-tag {
  display: inline-block;
  font-family: 'JetBrains Mono';
  font-size: 11px;
  color: #fff;
  padding: 4px 16px;
  transform: skewX(-8deg);
  margin-bottom: 20px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.carousel-title {
  font-family: Anybody;
  font-size: 48px;
  font-weight: 900;
  font-style: italic;
  color: #fff;
  text-transform: uppercase;
  line-height: 1.1;
  margin-bottom: 12px;
  filter: drop-shadow(0 0 20px rgba(160,80,240,0.4));
}

.carousel-sub {
  font-family: 'Hanken Grotesk';
  font-size: 18px;
  color: rgba(255,255,255,0.6);
}

.carousel-glow {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

/* 箭头 */
.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(20,10,40,0.6);
  border: 1px solid rgba(160,80,240,0.25);
  color: #fff;
  cursor: pointer;
  transition: all 0.3s;
  backdrop-filter: blur(8px);
}
.carousel-arrow:hover { background: rgba(100,40,180,0.4); border-color: rgba(200,140,255,0.5); }
.carousel-arrow-left { left: 16px; }
.carousel-arrow-right { right: 16px; }

/* 指示点 */
.carousel-dots {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  z-index: 10;
}
.carousel-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255,255,255,0.3);
  border: none;
  cursor: pointer;
  transition: all 0.3s;
}
.carousel-dot.active { background: #d0a0ff; box-shadow: 0 0 8px rgba(160,80,240,0.6); }

/* ====== 搜索 ====== */
.home-search {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 14px;
  background: rgba(30,32,36,0.78);
  border: 1px solid rgba(160,80,240,0.24);
  padding: 14px 16px;
  box-shadow: 0 0 24px rgba(100,40,180,0.12);
}
.home-search input {
  width: 100%;
  background: transparent;
  outline: none;
  color: #e2e2e8;
  font-family: 'JetBrains Mono';
  font-size: 14px;
}
.home-search button {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #f0e0ff;
  background: rgba(128,64,192,0.22);
  border: 1px solid rgba(200,140,255,0.28);
}

/* ====== 资讯卡片 ====== */
.news-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.news-card {
  position: relative;
  background: #1a1c20;
  border: 1px solid rgba(160,80,240,0.12);
  overflow: hidden;
  transition: all 0.3s;
}
.news-card:hover {
  border-color: rgba(160,80,240,0.3);
  transform: translateY(-2px);
}

.news-card-inner {
  padding: 24px;
  position: relative;
  z-index: 2;
}

.news-card-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 100% 0%, rgba(160,80,240,0.08), transparent 60%);
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
  z-index: 1;
}
.news-card:hover .news-card-glow { opacity: 1; }

.news-tag {
  font-family: 'JetBrains Mono';
  font-size: 10px;
  padding: 3px 10px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  transform: skewX(-8deg);
  display: inline-block;
}

.news-time {
  font-size: 11px;
  color: rgba(255,255,255,0.3);
}

.news-title {
  font-family: Anybody;
  font-size: 20px;
  font-weight: 800;
  font-style: italic;
  color: #fff;
  margin-bottom: 8px;
  line-height: 1.2;
}

.news-summary {
  font-family: 'Hanken Grotesk';
  font-size: 14px;
  color: rgba(255,255,255,0.5);
  line-height: 1.6;
  margin-bottom: 12px;
}

.news-link {
  font-size: 12px;
  color: rgba(180,130,240,0.6);
  transition: color 0.3s;
}
.news-card:hover .news-link { color: #c090f0; }

@media (max-width: 768px) {
  .news-grid { grid-template-columns: 1fr; }
  .carousel-title { font-size: 28px; }
  .carousel-slide { min-height: 280px; }
}
</style>
