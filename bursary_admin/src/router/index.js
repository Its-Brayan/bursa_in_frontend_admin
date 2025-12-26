import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
  {
    path:'/dashboard',
    name:'home',
    component: () => import('@/Views/HomeView.vue'),

  },
  {
    path:'/bursaries',
    name:'bursaries',
    component : () => import('@/Views/BursaryView.vue'),
  },
  {
    path:'/applications',
    name:'applicants',
    component : () => import('@/Views/ApplicationsView.vue'),

  },
  {
    path:'/payments',
    name:'payments',
    component : () => import('@/Views/PaymentsView.vue'),
  },
  {
    path:'/reports',
    name:'reports',
    component : () => import('@/Views/ReportsView.vue'),
  },
  {
    path:'/settings',
    name:'settings',
    component : () => import('@/Views/SettingsView.vue')
  }
  ],
})

export default router
