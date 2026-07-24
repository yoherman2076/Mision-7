import type { RouteRecordRaw } from 'vue-router'

export const rolesRoutes: RouteRecordRaw = {
  path: 'roles',
  name: 'roles',
  component: () => import('../pages/RolesPage.vue'),
  meta: { requiresAuth: true },
}
