import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomePage.vue'),
  },
  {
    path: '/characters',
    name: 'Characters',
    component: () => import('@/views/CharactersPage.vue'),
  },
  {
    path: '/characters/:id',
    name: 'CharacterDetail',
    component: () => import('@/views/CharacterDetailPage.vue'),
  },
  {
    path: '/community',
    name: 'Community',
    component: () => import('@/views/CommunityPage.vue'),
  },
  {
    path: '/community/:id',
    name: 'PostDetail',
    component: () => import('@/views/PostDetailPage.vue'),
  },
  {
    path: '/combos',
    name: 'Combos',
    component: () => import('@/views/CombosPage.vue'),
  },
  {
    path: '/combos/:id',
    name: 'ComboDetail',
    component: () => import('@/views/ComboDetailPage.vue'),
  },
  {
    path: '/ai-recommend',
    name: 'AiRecommend',
    component: () => import('@/views/AiRecommendPage.vue'),
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/views/ProfilePage.vue'),
  },
  {
    path: '/favorites',
    name: 'Favorites',
    component: () => import('@/views/FavoritesPage.vue'),
  },
  {
    path: '/news/:id',
    name: 'NewsDetail',
    component: () => import('@/views/NewsDetailPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
