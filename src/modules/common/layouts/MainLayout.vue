<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow p-4 flex justify-between items-center">
      <h1 class="text-lg font-bold">Mi App</h1>
      <nav class="space-x-4">
        <router-link :to="{ name: 'home' }" class="text-blue-600 hover:underline">Home</router-link>
        <router-link :to="{ name: 'dashboard' }" class="text-blue-600 hover:underline">Dashboard</router-link>
        <router-link :to="{ name: 'profile' }" class="text-blue-600 hover:underline">Perfil</router-link>
        <router-link :to="{ name: 'roles' }" class="text-blue-600 hover:underline">Roles</router-link>
        <button @click="handleLogout" class="text-red-600 hover:underline ml-4">Cerrar sesión</button>
      </nav>
    </header>
    <main class="p-6">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../auth/store/authStore'

const router = useRouter()
const auth = useAuthStore()

function handleLogout() {
  auth.logout()
  router.push({ name: 'login' })
}
</script>
