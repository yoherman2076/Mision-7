import { createRouter, createWebHistory } from 'vue-router'
import { routes } from '../routes'

import api from '../services/axios'

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to, from, next) => {
  const token = localStorage.getItem("token")

  if (to.path.startsWith("/auth") && token) {
    return next("/")
  }

  if (!to.meta.requiresAuth) {
    return next()
  }

  if (!token) {
    return next("/auth/login")
  }

  try {
    await api.get("/auth/validate")
    next()
  } catch {
    localStorage.removeItem("token")
    next("/auth/login")
  }
})

export default router