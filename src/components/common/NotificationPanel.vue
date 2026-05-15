<template>
  <Teleport to="body">
    <transition name="panel">
      <aside v-if="ui.showNotifications" class="notify-panel">
        <div class="flex items-center justify-between mb-5">
          <h2 class="font-headline-lg text-headline-lg-mobile text-primary italic uppercase">通知</h2>
          <button class="text-outline hover:text-primary" @click="ui.closeNotifications()">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        <div v-if="items.length" class="space-y-3">
          <button v-for="n in items" :key="n.id" class="notify-item" @click="markRead(n)">
            <span :class="['dot', { unread: !n.read }]"></span>
            <span>
              <strong>{{ n.title }}</strong>
              <small>{{ n.content }}</small>
            </span>
          </button>
        </div>
        <div v-else class="empty">暂无通知</div>
      </aside>
    </transition>
  </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue'
import { api } from '@/js/api'
import { useUiStore } from '@/js/stores/ui'

const ui = useUiStore()
const items = ref([])

async function load() {
  const result = await api.getNotifications({ page: 1, pageSize: 20 })
  items.value = result.list || []
}

async function markRead(item) {
  await api.markNotificationRead(item.id)
  item.read = true
}

watch(() => ui.showNotifications, (open) => {
  if (open) load()
})
</script>

<style scoped>
.notify-panel {
  position: fixed;
  top: 72px;
  right: 28px;
  z-index: 105;
  width: min(360px, calc(100vw - 32px));
  background: rgba(30,32,36,0.98);
  border: 1px solid rgba(160,80,240,0.25);
  padding: 20px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.35);
}
.notify-item {
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px;
  text-align: left;
  padding: 12px;
  border: 1px solid rgba(255,255,255,0.06);
}
.notify-item strong,
.notify-item small {
  display: block;
}
.notify-item strong { color: #f0e0ff; font-family: Anybody; }
.notify-item small { color: #c8c0d8; font-family: 'JetBrains Mono'; font-size: 11px; margin-top: 4px; }
.dot {
  width: 8px;
  height: 8px;
  margin-top: 6px;
  background: #4a3a60;
}
.dot.unread { background: #d0a0ff; box-shadow: 0 0 8px rgba(160,80,240,0.8); }
.empty {
  color: #7a6a90;
  font-family: 'JetBrains Mono';
  text-align: center;
  padding: 40px 0;
}
.panel-enter-active,
.panel-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.panel-enter-from,
.panel-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
