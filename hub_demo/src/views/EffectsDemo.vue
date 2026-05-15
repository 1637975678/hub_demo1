<template>
  <div class="demo-page">

    <!-- ====== 0. 紫透液态玻璃状态栏 ====== -->
    <section class="demo-section">
      <h2 class="section-title slanted"><span class="un-slant">00 / 紫透液态玻璃状态栏</span></h2>

      <div class="liquid-bar-wrapper">
        <div class="liquid-glass-bar">
          <!-- 液态波浪底层 -->
          <div class="liquid-waves">
            <div class="wave wave-1"></div>
            <div class="wave wave-2"></div>
            <div class="wave wave-3"></div>
          </div>

          <!-- 玻璃主体 -->
          <div class="glass-body">
            <!-- 左侧 Logo -->
            <div class="flex items-center gap-3">
              <div class="logo-mark">
                <span class="material-symbols-outlined">sports_martial_arts</span>
              </div>
              <span class="logo-text">SF6 TRAINING HUB</span>
            </div>

            <!-- 中间导航 -->
            <div class="nav-items">
              <span class="nav-dot active"></span>
              <span class="nav-label active">角色</span>
              <span class="nav-dot"></span>
              <span class="nav-label">社区</span>
              <span class="nav-dot"></span>
              <span class="nav-label">连招</span>
              <span class="nav-dot"></span>
              <span class="nav-label">档案</span>
            </div>

            <!-- 右侧状态 -->
            <div class="status-area">
              <div class="status-pill">
                <span class="status-dot-live"></span>
                ONLINE
              </div>
              <div class="glass-avatar"></div>
            </div>
          </div>

          <!-- 虹彩边缘 -->
          <div class="iridescent-edge"></div>
        </div>

        <!-- 颜色变体 -->
        <div class="liquid-glass-bar variant-warm">
          <div class="liquid-waves">
            <div class="wave wave-1"></div>
            <div class="wave wave-2"></div>
          </div>
          <div class="glass-body">
            <div class="flex items-center gap-3">
              <div class="logo-mark warm">
                <span class="material-symbols-outlined">local_fire_department</span>
              </div>
              <span class="logo-text warm">BATTLE STATUS</span>
            </div>
            <div class="flex gap-6 items-center">
              <div class="stat-mini">
                <span class="stat-val">45,200</span>
                <span class="stat-label">LP</span>
              </div>
              <div class="stat-mini">
                <span class="stat-val">62%</span>
                <span class="stat-label">WR</span>
              </div>
              <div class="stat-mini">
                <span class="stat-val">MASTER</span>
                <span class="stat-label">RANK</span>
              </div>
            </div>
            <div class="status-pill warm">
              <span class="status-dot-live warm"></span>
              IN QUEUE
            </div>
          </div>
          <div class="iridescent-edge warm"></div>
        </div>
      </div>
    </section>

    <!-- ====== SF6 官网导航栏复刻 ====== -->
    <section class="demo-section">
      <h2 class="section-title slanted"><span class="un-slant">SF6 官网导航栏</span></h2>

      <!-- 模拟页面容器 -->
      <div class="sf6-nav-demo">
        <!-- 全透紫光导航栏 -->
        <header class="purple-aura-nav" :class="{ 'nav-shrunk': navSolid }">
          <div class="purple-nav-inner">
            <a href="#" class="purple-logo">
              <span class="font-headline-lg italic font-black glow-y logo-text-shrink">SF6</span>
            </a>
            <nav class="purple-nav-links">
              <a href="#" class="purple-nav-link active">TOP</a>
              <a href="#" class="purple-nav-link">ABOUT</a>
              <a href="#" class="purple-nav-link">MODE</a>
              <a href="#" class="purple-nav-link">CHARACTER</a>
              <a href="#" class="purple-nav-link">NEWS</a>
            </nav>
            <div class="purple-nav-lang">
              <span class="material-symbols-outlined">language</span>
              JA
            </div>
          </div>
          <div class="aura-glow aura-up"></div>
          <div class="aura-glow aura-line"></div>
          <div class="aura-glow aura-down"></div>
        </header>

        <!-- 模拟可滚动内容 -->
        <div class="sf6-mock-content" @scroll="onNavScroll">
          <div class="sf6-hero-placeholder">
            <h1 class="font-display-lg text-[64px] text-primary italic uppercase glow-y leading-none mb-4">THE<br>NEXT<br>GENERATION</h1>
            <p class="font-label-mono text-on-surface-variant">向下滚动 → 导航栏收缩变窄</p>
          </div>
          <div class="sf6-dummy-blocks">
            <div v-for="i in 6" :key="i" class="sf6-dummy-block" :style="{ opacity: 0.3 + i * 0.1 }">
              <span>CONTENT BLOCK {{ i }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 1. 涂鸦喷溅入场 ====== -->
    <section class="demo-section">
      <h2 class="section-title slanted"><span class="un-slant">01 / 涂鸦喷溅入场</span></h2>
      <div class="grid grid-cols-3 gap-6">
        <div v-for="(c, i) in sprayCards" :key="i"
          class="spray-card"
          :style="{ animationDelay: i * 0.15 + 's', backgroundImage: `url(${c.img})` }"
        >
          <div class="spray-overlay"></div>
          <span class="spray-label">{{ c.label }}</span>
        </div>
      </div>
    </section>

    <!-- ====== 2. 霓虹脉冲光晕 ====== -->
    <section class="demo-section">
      <h2 class="section-title slanted"><span class="un-slant">02 / 霓虹脉冲光晕</span></h2>
      <div class="flex flex-wrap gap-8 justify-center">
        <div v-for="(glow, i) in glows" :key="i"
          class="neon-box"
          :style="{ '--glow-color': glow.color, '--glow-name': `'${glow.name}'`, animationDelay: i * 0.3 + 's' }"
        >
          <span>{{ glow.name }}</span>
          <div class="neon-bar" :style="{ background: glow.color }"></div>
        </div>
      </div>
    </section>

    <!-- ====== 3. 斜切分割线滚动揭露 ====== -->
    <section class="demo-section">
      <h2 class="section-title slanted"><span class="un-slant">03 / 斜切揭露</span></h2>
      <div class="reveal-list space-y-4">
        <div v-for="i in 4" :key="i" class="reveal-item" :style="{ animationDelay: i * 0.2 + 's' }">
          <div class="reveal-mask"></div>
          <div class="reveal-content flex items-center gap-4">
            <span class="text-4xl material-symbols-outlined glow-y">sports_martial_arts</span>
            <div>
              <h3 class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase">FIGHTER DATA v{{ i }}.0</h3>
              <p class="font-label-mono text-outline">帧数已载入 · 连招已优化 · 准备战斗</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 4. 墨迹粒子爆炸 ====== -->
    <section class="demo-section">
      <h2 class="section-title slanted"><span class="un-slant">04 / 墨迹粒子爆炸</span></h2>
      <div class="ink-container" @click="burst">
        <div class="ink-target">点击引爆</div>
        <div v-for="(p, i) in particles" :key="i"
          class="ink-particle"
          :style="{
            left: p.x + '%',
            top: p.y + '%',
            '--dx': p.dx,
            '--dy': p.dy,
            '--size': p.size + 'px',
            '--hue': p.hue,
            '--delay': p.delay + 's',
            '--dur': p.dur + 's',
          }"
        ></div>
      </div>
    </section>

    <!-- ====== 5. 角色立绘视差倾斜 ====== -->
    <section class="demo-section">
      <h2 class="section-title slanted"><span class="un-slant">05 / 视差倾斜追踪</span></h2>
      <div class="parallax-card" @mousemove="parallax" @mouseleave="resetParallax">
        <div class="parallax-bg" :style="{ transform: `translate(${px * 30}px, ${py * 30}px) scale(1.05)` }"></div>
        <div class="parallax-fg" :style="{ transform: `translate(${px * 60}px, ${py * 60}px)` }">
          <h1 class="font-display-lg text-[48px] text-primary italic uppercase glow-y leading-none">RYU</h1>
          <p class="font-label-mono text-tertiary-container">風の如く · 林の如く · 火の如く · 山の如く</p>
          <div class="tilt-bar mt-4" :style="{ transform: `scaleX(${1 + Math.abs(px) * 2})` }"></div>
        </div>
      </div>
    </section>

    <!-- ====== 6. 闪光掠过 ====== -->
    <section class="demo-section">
      <h2 class="section-title slanted"><span class="un-slant">06 / 刀光掠过</span></h2>
      <button class="slash-btn" @mouseenter="slashActive = true" @mouseleave="slashActive = false">
        <span class="slash-text un-slant block">HADOUKEN</span>
        <div class="slash-line" :class="{ active: slashActive }"></div>
      </button>
    </section>

    <!-- ====== 7. 脉冲震动 ====== -->
    <section class="demo-section">
      <h2 class="section-title slanted"><span class="un-slant">07 / Drive Impact 震动</span></h2>
      <div class="impact-bg" :class="{ shake: shaking }" @click="shake">
        <div class="impact-ring" :class="{ pulse: shaking }"></div>
        <div class="impact-ring" :class="{ pulse: shaking }" style="--i: 0.15"></div>
        <div class="impact-ring" :class="{ pulse: shaking }" style="--i: 0.3"></div>
        <span class="impact-text font-headline-xl text-headline-xl text-primary italic uppercase glow-c">DRIVE IMPACT</span>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

// Spray cards
const sprayCards = [
  { label: '波動拳', img: 'https://images.wallpapersden.com/image/download/ryu-hd-street-fighter-6_bWlmaWiUmZqaraWkpJRmbmdlrWZlbWU.jpg' },
  { label: '昇龍拳', img: 'https://images.wallpapersden.com/image/download/ryu-hd-street-fighter-6_bWlmaWiUmZqaraWkpJRmbmdlrWZlbWU.jpg' },
  { label: '竜巻旋風脚', img: 'https://images.wallpapersden.com/image/download/ryu-hd-street-fighter-6_bWlmaWiUmZqaraWkpJRmbmdlrWZlbWU.jpg' },
]

// Neon glows
const glows = [
  { name: 'DRIVE', color: '#00fbfb' },
  { name: 'CRITICAL', color: '#eaea00' },
  { name: 'REVERSAL', color: '#fe00fe' },
]

// Ink particles
const particles = ref([])
function burst() {
  const arr = []
  for (let i = 0; i < 40; i++) {
    arr.push({
      x: Math.random() * 100,
      y: Math.random() * 100,
      dx: (Math.random() - 0.5) * 300,
      dy: (Math.random() - 0.5) * 300,
      size: Math.random() * 20 + 4,
      hue: Math.random() * 60 + 180,
      delay: Math.random() * 0.3,
      dur: Math.random() * 0.6 + 0.4,
    })
  }
  particles.value = arr
  setTimeout(() => (particles.value = []), 1500)
}

// Parallax
const px = ref(0)
const py = ref(0)
function parallax(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  px.value = (e.clientX - rect.left) / rect.width - 0.5
  py.value = (e.clientY - rect.top) / rect.height - 0.5
}
function resetParallax() { px.value = 0; py.value = 0 }

// Slash
const slashActive = ref(false)

// Shake
const shaking = ref(false)
function shake() {
  shaking.value = true
  setTimeout(() => (shaking.value = false), 600)
}

// SF6 navbar scroll
const navSolid = ref(false)
function onNavScroll(e) {
  navSolid.value = e.target.scrollTop > 80
}
</script>

<style scoped>
.demo-page { max-width: 1440px; margin: 0 auto; }

.demo-section { margin-bottom: 80px; }

.section-title {
  border-bottom: 2px solid #333539;
  padding-bottom: 12px;
  margin-bottom: 32px;
  font-family: Anybody;
  font-size: 24px;
  font-weight: 800;
  color: #e2e2e8;
  text-transform: uppercase;
  letter-spacing: -0.02em;
}

/* ====== 0. 液态玻璃栏 ====== */
.liquid-bar-wrapper { display: flex; flex-direction: column; gap: 24px; }

.liquid-glass-bar {
  position: relative;
  height: 72px;
  overflow: hidden;
  border-radius: 18px;
  background: transparent;
}
.liquid-glass-bar::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg,
    rgba(120, 40, 200, 0.12) 0%,
    rgba(80, 20, 180, 0.08) 30%,
    rgba(40, 10, 140, 0.05) 60%,
    rgba(100, 30, 200, 0.10) 100%
  );
  z-index: 0;
}

/* 波浪层 */
.liquid-waves {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 28px;
  overflow: hidden;
  z-index: 0;
}
.wave {
  position: absolute;
  bottom: 0;
  width: 200%;
  height: 100%;
  opacity: 0.22;
}
.wave-1 {
  background: linear-gradient(180deg,
    transparent 0%,
    rgba(160, 80, 240, 0.25) 40%,
    rgba(200, 100, 255, 0.12) 100%
  );
  border-radius: 40%;
  animation: liquidDrift 6s ease-in-out infinite;
}
.wave-2 {
  background: linear-gradient(180deg,
    transparent 0%,
    rgba(120, 40, 220, 0.2) 40%,
    rgba(180, 60, 250, 0.1) 100%
  );
  border-radius: 35%;
  animation: liquidDrift 8s ease-in-out -2s infinite;
}
.wave-3 {
  background: linear-gradient(180deg,
    transparent 0%,
    rgba(100, 20, 200, 0.18) 30%,
    rgba(140, 50, 230, 0.08) 100%
  );
  border-radius: 45%;
  animation: liquidDrift 10s ease-in-out -4s infinite;
}
@keyframes liquidDrift {
  0%, 100% { transform: translateX(-5%) translateY(8px); }
  50% { transform: translateX(5%) translateY(0); }
}

/* 玻璃主体 */
.glass-body {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 100%;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  background: rgba(20, 10, 40, 0.10);
  border: 1px solid rgba(180, 120, 255, 0.12);
  border-radius: 18px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 4px 24px rgba(80, 20, 180, 0.08),
    0 1px 4px rgba(0, 0, 0, 0.2);
}

.logo-mark {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(180, 100, 255, 0.4), rgba(100, 30, 200, 0.6));
  border: 1px solid rgba(200, 140, 255, 0.5);
  border-radius: 10px;
  box-shadow: 0 0 16px rgba(140, 60, 240, 0.4), inset 0 1px 0 rgba(255,255,255,0.1);
}
.logo-mark span {
  font-size: 20px;
  color: #e8d5ff;
  filter: drop-shadow(0 0 4px rgba(200,150,255,0.6));
}
.logo-mark.warm {
  background: linear-gradient(135deg, rgba(255, 140, 60, 0.4), rgba(220, 80, 30, 0.6));
  border-color: rgba(255, 160, 100, 0.5);
  box-shadow: 0 0 16px rgba(240, 100, 40, 0.4), inset 0 1px 0 rgba(255,255,255,0.1);
}
.logo-mark.warm span { color: #ffe0d0; filter: drop-shadow(0 0 4px rgba(255,150,80,0.6)); }

.logo-text {
  font-family: Anybody;
  font-size: 16px;
  font-weight: 900;
  font-style: italic;
  color: #e8d5ff;
  text-transform: uppercase;
  letter-spacing: -0.01em;
  text-shadow: 0 0 12px rgba(160, 80, 240, 0.5);
}
.logo-text.warm { color: #ffe0d0; text-shadow: 0 0 12px rgba(240, 100, 40, 0.5); }

/* 导航 */
.nav-items {
  display: flex;
  align-items: center;
  gap: 6px;
}
.nav-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(200, 160, 240, 0.3);
  transition: all 0.3s;
}
.nav-dot.active {
  background: #d4a0ff;
  box-shadow: 0 0 8px rgba(200, 140, 255, 0.7);
}
.nav-label {
  font-family: 'JetBrains Mono';
  font-size: 11px;
  color: rgba(220, 200, 240, 0.6);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: color 0.3s;
}
.nav-label.active { color: #d4a0ff; }

/* 状态区 */
.status-area { display: flex; align-items: center; gap: 12px; }
.status-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 14px;
  border-radius: 20px;
  background: rgba(100, 40, 180, 0.15);
  border: 1px solid rgba(180, 120, 255, 0.18);
  font-family: 'JetBrains Mono';
  font-size: 11px;
  color: #d4b8ff;
  letter-spacing: 0.05em;
  backdrop-filter: blur(8px);
}
.status-pill.warm { background: rgba(180, 60, 20, 0.15); border-color: rgba(255, 140, 80, 0.18); color: #ffc8a0; }
.status-dot-live {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #b080ff;
  box-shadow: 0 0 6px #b080ff, 0 0 12px rgba(160, 80, 255, 0.5);
  animation: livePulse 2s ease-in-out infinite;
}
.status-dot-live.warm { background: #ff9060; box-shadow: 0 0 6px #ff9060, 0 0 12px rgba(255, 120, 50, 0.5); }
@keyframes livePulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(1.5); }
}

.glass-avatar {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: linear-gradient(135deg, rgba(140, 80, 220, 0.5), rgba(80, 20, 160, 0.7));
  border: 1px solid rgba(200, 140, 255, 0.4);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.1);
}

/* 虹彩边缘 */
.iridescent-edge {
  position: absolute;
  top: 0;
  left: 10%;
  right: 10%;
  height: 1px;
  background: linear-gradient(90deg,
    transparent,
    rgba(200, 150, 255, 0.5) 20%,
    rgba(255, 200, 240, 0.7) 50%,
    rgba(200, 150, 255, 0.5) 80%,
    transparent
  );
  z-index: 3;
  animation: iridescentShimmer 4s ease-in-out infinite;
}
.iridescent-edge.warm {
  background: linear-gradient(90deg,
    transparent,
    rgba(255, 160, 100, 0.5) 20%,
    rgba(255, 220, 180, 0.7) 50%,
    rgba(255, 160, 100, 0.5) 80%,
    transparent
  );
}
@keyframes iridescentShimmer {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

/* 变体 - 暖色 */
.liquid-glass-bar.variant-warm::before {
  background: linear-gradient(135deg,
    rgba(200, 80, 40, 0.25) 0%,
    rgba(180, 60, 20, 0.18) 30%,
    rgba(140, 30, 10, 0.12) 60%,
    rgba(200, 70, 30, 0.22) 100%
  );
}
.liquid-glass-bar.variant-warm .glass-body {
  background: rgba(30, 10, 5, 0.12);
  border-color: rgba(255, 140, 80, 0.15);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 4px 24px rgba(180, 60, 20, 0.1),
    0 1px 4px rgba(0, 0, 0, 0.25);
}
.variant-warm .wave-1 {
  background: linear-gradient(180deg,
    transparent 0%,
    rgba(240, 100, 50, 0.5) 40%,
    rgba(255, 140, 80, 0.2) 100%
  );
}
.variant-warm .wave-2 {
  background: linear-gradient(180deg,
    transparent 0%,
    rgba(220, 80, 30, 0.4) 40%,
    rgba(240, 100, 50, 0.15) 100%
  );
}

/* 迷你统计 */
.stat-mini { text-align: center; }
.stat-val {
  display: block;
  font-family: Anybody;
  font-size: 16px;
  font-weight: 800;
  font-style: italic;
  color: #ffe0d0;
  text-shadow: 0 0 8px rgba(255, 120, 60, 0.4);
}
.stat-label {
  font-family: 'JetBrains Mono';
  font-size: 9px;
  color: rgba(255, 200, 160, 0.6);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

/* ====== SF6 全透紫光导航栏 ====== */
.sf6-nav-demo {
  position: relative;
  border: 2px solid #333539;
  border-radius: 12px;
  overflow: hidden;
}

.purple-aura-nav {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  height: 64px;
  background: transparent;
  overflow: visible;
  transition: height 0.35s ease;
}
.purple-aura-nav.nav-shrunk { height: 48px; }

.purple-nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  height: 100%;
  position: relative;
  z-index: 2;
  transition: padding 0.35s ease;
}
.nav-shrunk .purple-nav-inner { padding: 0 32px; }

.purple-logo {
  text-decoration: none;
  font-size: 18px;
}
.logo-text-shrink { transition: font-size 0.35s ease; }
.nav-shrunk .logo-text-shrink { font-size: 20px; }

.purple-nav-links { display: flex; gap: 32px; transition: gap 0.35s ease; }
.nav-shrunk .purple-nav-links { gap: 24px; }
.purple-nav-link {
  font-family: 'JetBrains Mono';
  font-size: 13px;
  color: rgba(255,255,255,0.5);
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  transition: color 0.3s;
  position: relative;
}
.purple-nav-link:hover,
.purple-nav-link.active { color: #d4a0ff; text-shadow: 0 0 8px rgba(160,80,240,0.5); }
.purple-nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 0;
  right: 0;
  height: 2px;
  background: #b060f0;
  box-shadow: 0 0 10px #b060f0, 0 0 20px rgba(160,80,240,0.5);
}

.purple-nav-lang {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'JetBrains Mono';
  font-size: 12px;
  color: rgba(255,255,255,0.5);
}

/* 底部边框紫色光晕 */
.aura-glow {
  position: absolute;
  left: 0;
  right: 0;
  pointer-events: none;
  z-index: 0;
}
.aura-up {
  bottom: 0;
  height: 96px;
  background: linear-gradient(to top,
    rgba(160, 80, 240, 0.55) 0%,
    rgba(130, 50, 220, 0.3) 15%,
    rgba(100, 30, 200, 0.12) 40%,
    rgba(80, 20, 160, 0.03) 70%,
    transparent 100%
  );
}
.aura-line {
  bottom: 0;
  height: 1px;
  background: #d0a0ff;
  box-shadow: 0 0 6px rgba(200, 140, 255, 0.9), 0 0 2px rgba(220, 180, 255, 0.8);
}
.aura-down {
  bottom: -48px;
  height: 48px;
  background: linear-gradient(to bottom,
    rgba(160, 80, 240, 0.55) 0%,
    rgba(130, 50, 220, 0.25) 20%,
    rgba(100, 30, 200, 0.08) 50%,
    transparent 100%
  );
}

/* 模拟内容 */
.sf6-mock-content {
  height: 500px;
  overflow-y: auto;
}
.sf6-hero-placeholder {
  height: 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: 64px;
  background:
    radial-gradient(ellipse at center, rgba(234,234,0,0.06) 0%, transparent 70%),
    linear-gradient(135deg, #0a0a10 0%, #111118 30%, #0d0d18 60%, #101018 100%);
  text-align: center;
}
.sf6-dummy-blocks { padding: 24px; display: flex; flex-direction: column; gap: 16px; }
.sf6-dummy-block {
  height: 64px;
  background: linear-gradient(90deg, #1a1c20, #282a2e);
  border: 1px solid #333539;
  display: flex;
  align-items: center;
  padding: 0 20px;
  font-family: 'JetBrains Mono';
  font-size: 12px;
  color: rgba(255,255,255,0.3);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

/* ====== 1. 喷溅卡片 ====== */
.spray-card {
  position: relative;
  aspect-ratio: 3/4;
  background-size: cover;
  background-position: center;
  overflow: hidden;
  animation: sprayIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
  cursor: pointer;
  clip-path: polygon(0 0, 100% 0, 95% 100%, 5% 100%);
}
.spray-card::before {
  content: '';
  position: absolute;
  inset: -50%;
  background: radial-gradient(circle at center, var(--c, #eaea00) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.5s;
  mix-blend-mode: overlay;
}
.spray-card:hover::before { opacity: 0.4; }
.spray-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, #0c0e12 0%, transparent 60%);
}
.spray-label {
  position: absolute;
  bottom: 16px;
  left: 16px;
  font-family: Anybody;
  font-size: 24px;
  font-weight: 900;
  font-style: italic;
  color: #eaea00;
  text-transform: uppercase;
  filter: drop-shadow(0 0 8px rgba(234,234,0,0.6));
  z-index: 2;
}

@keyframes sprayIn {
  0%   { opacity: 0; transform: scale(0.8) translateY(40px); filter: blur(10px); }
  60%  { filter: blur(0); }
  100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
}

/* ====== 2. 霓虹脉冲 ====== */
.neon-box {
  width: 180px;
  padding: 24px;
  background: #1e2024;
  border: 2px solid #333539;
  text-align: center;
  animation: neonPulse 2s ease-in-out infinite;
}
.neon-box span {
  font-family: Anybody;
  font-size: 20px;
  font-weight: 900;
  font-style: italic;
  color: var(--glow-color);
  text-transform: uppercase;
  filter: drop-shadow(0 0 12px var(--glow-color));
}
.neon-bar {
  height: 4px;
  margin-top: 12px;
  transform: skewX(-8deg);
  filter: drop-shadow(0 0 6px var(--glow-color));
  animation: barGrow 2s ease-in-out infinite;
}

@keyframes neonPulse {
  0%, 100% { border-color: #333539; }
  50% { border-color: var(--glow-color); box-shadow: 0 0 20px rgba(var(--glow-color), 0.3); }
}
@keyframes barGrow {
  0%, 100% { transform: skewX(-8deg) scaleX(0.3); }
  50% { transform: skewX(-8deg) scaleX(1); }
}

/* ====== 3. 斜切揭露 ====== */
.reveal-item {
  position: relative;
  overflow: hidden;
  background: #1e2024;
  border: 1px solid #333539;
  padding: 20px;
  animation: revealClip 1s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.reveal-mask {
  position: absolute;
  inset: 0;
  background: #eaea00;
  transform: skewX(-20deg) translateX(-120%);
  animation: maskSlide 1s cubic-bezier(0.7, 0, 0.3, 1) both;
  z-index: 5;
  pointer-events: none;
}
.reveal-item:nth-child(2) .reveal-mask { animation-delay: 0.15s; }
.reveal-item:nth-child(3) .reveal-mask { animation-delay: 0.3s; }
.reveal-item:nth-child(4) .reveal-mask { animation-delay: 0.45s; }
.reveal-item:nth-child(2) { animation-delay: 0.2s; }
.reveal-item:nth-child(3) { animation-delay: 0.4s; }
.reveal-item:nth-child(4) { animation-delay: 0.6s; }

@keyframes revealClip {
  0%   { opacity: 0; }
  40%  { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes maskSlide {
  0%   { transform: skewX(-20deg) translateX(-120%); }
  60%  { transform: skewX(-20deg) translateX(120%); }
  100% { transform: skewX(-20deg) translateX(120%); }
}

/* ====== 4. 墨迹粒子 ====== */
.ink-container {
  position: relative;
  height: 300px;
  background: #111318;
  border: 2px solid #333539;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  cursor: pointer;
  user-select: none;
}
.ink-target {
  font-family: Anybody;
  font-size: 32px;
  font-weight: 900;
  font-style: italic;
  color: #e2e2e8;
  text-transform: uppercase;
  z-index: 2;
  transition: color 0.3s;
}
.ink-container:active .ink-target { color: #eaea00; }
.ink-particle {
  position: absolute;
  width: var(--size);
  height: var(--size);
  background: hsl(var(--hue), 100%, 50%);
  border-radius: 50%;
  animation: inkBurst var(--dur) ease-out var(--delay) both;
  mix-blend-mode: screen;
}
@keyframes inkBurst {
  0%   { transform: translate(0, 0) scale(1); opacity: 1; }
  100% { transform: translate(calc(var(--dx) * 1px), calc(var(--dy) * 1px)) scale(0); opacity: 0; }
}

/* ====== 5. 视差倾斜 ====== */
.parallax-card {
  position: relative;
  height: 360px;
  overflow: hidden;
  border: 2px solid #333539;
  cursor: crosshair;
}
.parallax-bg {
  position: absolute;
  inset: -20px;
  background: url('https://images.wallpapersden.com/image/download/ryu-hd-street-fighter-6_bWlmaWiUmZqaraWkpJRmbmdlrWZlbWU.jpg') center/cover;
  transition: transform 0.15s ease-out;
}
.parallax-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, #111318 0%, transparent 50%, #111318 100%);
}
.parallax-fg {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s ease-out;
  z-index: 2;
}
.tilt-bar {
  width: 120px;
  height: 4px;
  background: #eaea00;
  transform: skewX(-8deg);
  filter: drop-shadow(0 0 8px rgba(234,234,0,0.8));
  transition: transform 0.15s ease-out;
}

/* ====== 6. 刀光掠过 ====== */
.slash-btn {
  position: relative;
  overflow: hidden;
  padding: 20px 48px;
  background: #1e2024;
  border: 2px solid #333539;
  cursor: pointer;
  display: inline-block;
}
.slash-text {
  font-family: Anybody;
  font-size: 28px;
  font-weight: 900;
  font-style: italic;
  color: #e2e2e8;
  text-transform: uppercase;
  position: relative;
  z-index: 2;
  transition: color 0.3s;
}
.slash-btn:hover .slash-text { color: #eaea00; }
.slash-line {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(105deg, transparent 40%, rgba(234,234,0,0.4) 45%, rgba(234,234,0,0.6) 50%, rgba(234,234,0,0.4) 55%, transparent 60%);
  transform: skewX(-20deg);
  transition: left 0s;
}
.slash-line.active { left: 120%; transition: left 0.5s ease-in; }

/* ====== 7. Drive Impact 震动 ====== */
.impact-bg {
  position: relative;
  height: 300px;
  background: #111318;
  border: 2px solid #333539;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  overflow: hidden;
}
.impact-text {
  position: relative;
  z-index: 5;
  transition: transform 0.1s;
}
.impact-ring {
  position: absolute;
  inset: 20%;
  border: 3px solid #00fbfb;
  opacity: 0;
  pointer-events: none;
}
.impact-ring.pulse {
  animation: ringExpand 0.8s ease-out calc(var(--i, 0) * 1s) both;
}
.shake { animation: shake 0.6s ease-out; }
@keyframes shake {
  0%, 100% { transform: translate(0); }
  10%  { transform: translate(-6px, 4px); }
  20%  { transform: translate(6px, -4px); }
  30%  { transform: translate(-4px, -6px); }
  40%  { transform: translate(4px, 6px); }
  50%  { transform: translate(-2px, 2px); }
  60%  { transform: translate(2px, -2px); }
  70%  { transform: translate(-1px, -1px); }
  80%  { transform: translate(1px, 1px); }
}
@keyframes ringExpand {
  0%   { transform: scale(0.8); opacity: 1; border-width: 4px; }
  100% { transform: scale(2.5); opacity: 0; border-width: 1px; }
}
</style>
