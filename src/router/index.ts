import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/tense/:slug',
      name: 'tense-detail',
      component: () => import('../views/TenseDetailView.vue'),
    },
    {
      path: '/legend',
      name: 'legend',
      component: () => import('../views/LegendView.vue'),
    },
    {
      path: '/compare/present-simple-vs-continuous',
      name: 'compare-present',
      component: () => import('../views/CompareView.vue'),
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
