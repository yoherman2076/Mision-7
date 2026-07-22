import type { RouteRecordRaw } from 'vue-router'

const MainLayout = () => import('../layouts/MainLayout.vue')

export const commonRoutes: RouteRecordRaw = {
  path: '/',
  component: MainLayout,
  children: [
    {
      path: '',
      name: 'home',
      component: () => import('../pages/HomePage.vue'),
      meta: { requiresAuth: true },
    },
  ],
}
