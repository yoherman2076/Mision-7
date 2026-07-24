import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login, register } from '../services/authService'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const user = ref<any>(null)

  async function loginUser(email: string, password: string) {
    const data = await login(email, password)
    token.value = data.token
    user.value = data.user
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
  }

  function loadUserFromStorage() {
    const stored = localStorage.getItem('user')
    if (stored) {
      try {
        user.value = JSON.parse(stored)
      } catch {
        user.value = null
      }
    }
  }

  // Load user on init
  loadUserFromStorage()

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  function isAuthenticated(): boolean {
    return !!token.value
  }

  async function registerUser(data: { name: string; email: string; password: string }) {
    const response = await register(data)
    token.value = response.token
    user.value = response.user
    localStorage.setItem('token', response.token)
    localStorage.setItem('user', JSON.stringify(response.user))
  }

  return { token, user, loginUser, registerUser, logout, isAuthenticated, loadUserFromStorage }
})
