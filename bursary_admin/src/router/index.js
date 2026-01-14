import { createRouter, createWebHistory } from 'vue-router'
import {isUserLoggedIn} from '@/Auth/utils.js'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    
    {
      path:'/login',
      name:'login',
      component:() => import('@/Views/Authentication/LoginView.vue'),
      meta:{
        hideNavigation:true,
        requiresGuest:true,
      }

    },
  {
    path:'/dashboard',
    name:'home',
    component: () => import('@/Views/HomeView.vue'),

  },
  {
    path:'/bursaries',
    name:'bursaries',
    component : () => import('@/Views/BursaryView.vue'),
    meata:{
      requiresAuth:true,
    }
  },
  {
    path:'/applications',
    name:'applicants',
    component : () => import('@/Views/ApplicationsView.vue'),
    meta:{
      requiresAuth:true,
    }

  },
  {
    path:'/payments',
    name:'payments',
    component : () => import('@/Views/PaymentsView.vue'),
    meta:{
      requiresAuth:true,
    }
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
  },
  {
    path:'/details/:id',
    name:'StudentDetails',
    component :() => import('@/Views/StudentDetails.vue'),
    props:true,
  },
  {
    path:'/:pathMatch(.*)*',
    name:'not-found',
    redirect:(to) => {
      const user = isUserLoggedIn()
      return user ? '/dashboard' : '/login'
    }

  }
  ],
})
router.beforeEach((to,from,next)=>{
  const user = isUserLoggedIn();
  const isAuthenticated = user !== null;
  console.log(`Navigating to ${to.path} Authenticated:${isAuthenticated}`)

  if(to.meta?.requiresAuth){
    if(!isAuthenticated){
      console.log("Redirecting to login")
      next({name:"login"})
    }
  }
  if(to.meta?.requiresGuest){
    if(isAuthenticated){
      console.log("Redirecting to dashboard")
      next({name:'home'})
    }
  }
  next()
})
export default router
