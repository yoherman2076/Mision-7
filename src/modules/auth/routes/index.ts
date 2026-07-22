import type { RouteRecordRaw } from 'vue-router'

const AuthLayout = () => import('../layouts/AuthLayout.vue')

export const authRoutes: RouteRecordRaw = {
  path: '/auth',
  component: AuthLayout,
  children: [
    {
      path: 'login',
      name: 'login',
      component: () => import('../pages/LoginPage.vue'),
    },
    {
      path: 'register',
      name: 'register',
      component: () => import('../pages/RegisterPage.vue'),
    },
  ],
}
