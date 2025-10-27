import { createRouter, createWebHashHistory } from 'vue-router';
import { useAuthStore } from '../stores/authStore';

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'Landing',
      component: () => import('../pages/Landing/LandingPage.vue'),
    },
    {
      path: '/auth/login',
      name: 'Login',
      component: () => import('../pages/Auth/LoginPage.vue'),
    },
    {
      path: '/auth/signup',
      name: 'Signup',
      component: () => import('../pages/Auth/SignupPage.vue'),
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('../pages/Dashboard/DashboardPage.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/tickets',
      name: 'Tickets',
      component: () => import('../pages/Tickets/TicketsPage.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../pages/NotFound/NotFoundPage.vue'),
    },
  ],
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'Login' });
  } else {
    next();
  }
});

export default router;
