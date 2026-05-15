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
    path: '/effects-demo',
    name: 'EffectsDemo',
    component: () => import('@/views/EffectsDemo.vue'),
  },
  {
    path: '/favorites',
    name: 'Favorites',
    component: () => import('@/views/FavoritesPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
