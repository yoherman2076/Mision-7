<template>
  <div class="blob-bg min-h-screen">
    <nav class="fixed z-50 glass-nav w-[90%] rounded-full left-1/2 -translate-x-1/2 my-10 px-5 py-3 flex items-center gap-8">
      <router-link :to="{ name: 'home' }" class="font-montserrat font-bold text-lg text-primary ">
        Mission 7
      </router-link>
      <div class="flex items-center gap-6 flex-1 justify-center">
        <router-link
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          class="font-inter text-sm font-medium text-on-surface-variant hover:text-primary transition-colors duration-200"
        >
          {{ link.label }}
        </router-link>
      </div>
      <button
        @click="handleLogout"
        class="font-inter text-sm font-semibold text-on-primary gradient-primary px-4 py-1.5 rounded-full hover:opacity-90 transition-all duration-200 shrink-0"
      >
        Cerrar sesión
      </button>
    </nav>
    <main class="pt-24 pb-8 px-4 sm:px-6 lg:px-8 mx-auto relative z-10">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../auth/store/authStore'

const router = useRouter()
const auth = useAuthStore()

const navLinks = [
  { to: { name: 'home' }, label: 'Home' },
  { to: { name: 'dashboard' }, label: 'Dashboard' },
  { to: { name: 'profile' }, label: 'Perfil' },
  { to: { name: 'roles' }, label: 'Roles' },
]

function handleLogout() {
  auth.logout()
  router.push({ name: 'login' })
}
</script>
