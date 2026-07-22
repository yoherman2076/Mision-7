import { createRouter, createWebHistory } from 'vue-router'
import { commonRoutes } from '../modules/common/routes'
import { authRoutes } from '../modules/auth/routes'
import { dashboardRoutes } from '../modules/dashboard/routes'
import { profileRoutes } from '../modules/profile/routes'
import { rolesRoutes } from '../modules/roles/routes'

const routes = [
  commonRoutes,
  authRoutes,
]

commonRoutes.children?.push(dashboardRoutes)
commonRoutes.children?.push(profileRoutes)
commonRoutes.children?.push(rolesRoutes)

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from) => {
  const token = localStorage.getItem('token')

  if (to.path.startsWith('/auth') && token) {
    return '/'
  }

  if (!to.meta.requiresAuth) {
    return
  }

  if (!token) {
    return '/auth/login'
  }
})

export default router
