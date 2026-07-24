<template>
  <div class="fixed inset-0 bg-on-surface overflow-hidden flex items-center justify-center">
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="animate-blob absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/20"></div>
      <div class="animate-blob absolute top-1/2 -right-48 w-125 h-125 rounded-full bg-secondary-container/20" style="animation-delay: -3s;"></div>
      <div class="animate-blob absolute -bottom-32 left-1/4 w-80 h-80 rounded-full bg-tertiary-container/10" style="animation-delay: -6s;"></div>
    </div>
    <div class="w-full max-w-xl min-w-120 animate-fadeIn relative z-10">
    <div class="glass-card-dark rounded-2xl p-lg shadow-2xl">
      <form @submit.prevent="handleLogin" class="space-y-md">
        
        <div class="space-y-3">
          <div class="flex justify-between items-center px-1">
            <label for="email" class="font-inter text-label-md text-surface-dim">Correo electrónico</label>
          </div>
          <div class="relative">
            <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-tertiary text-[20px]">mail</span>
            <input
              id="email"
              v-model="email"
              type="email"  
              required
              class="input-field w-full rounded-md py-4 pl-12 pr-4 text-surface-bright font-inter"
              placeholder="nombre@diagram.es"
            />
          </div>
        </div>
        <div class="space-y-3">
          <div class="flex justify-between items-center px-1">
            <label for="password" class="font-inter text-label-md text-surface-dim">Password</label>
          </div>
          <div class="relative">
            <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-tertiary text-[20px]">lock</span>
            <input
              id="password"
              v-model="password"
              type="password"
              required
              class="input-field w-full rounded-md py-4 pl-12 pr-4 text-surface-bright font-inter"
              placeholder="••••••••"
            />
          </div>
        </div>
        <p v-if="error" class="text-error text-sm text-center font-medium mb-3">{{ error }}</p>
        <button
          type="submit"
          class="gradient-primary w-full py-4 rounded-2xl text-white font-inter text-label-md flex items-center justify-center gap-2 group"
        >
          <span>Sign In</span>
          <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </form>
    </div>
    <p class="text-center mt-lg text-surface-dim font-inter text-label-md">
      Don't have an account?
      <router-link :to="{ name: 'register' }" class="text-secondary-fixed-dim font-bold hover:text-secondary-container transition-colors ml-1">
        Register Now
      </router-link>
    </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/authStore'

const router = useRouter()
const auth = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')

async function handleLogin() {
  error.value = ''
  try {
    await auth.loginUser(email.value, password.value)
    router.push('/')
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Error al iniciar sesión'
  }
}
</script>
