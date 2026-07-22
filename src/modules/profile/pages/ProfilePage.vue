<template>
  <div class="max-w-lg mx-auto mt-10">
    <h1 class="text-2xl font-bold mb-6">Mi Perfil</h1>

    <div v-if="loading" class="text-gray-500">Cargando perfil...</div>

    <form v-else @submit.prevent="handleUpdate" class="space-y-4">
      <div>
        <label class="block text-sm font-medium mb-1">Nombre</label>
        <input v-model="form.name" type="text" required class="w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Apellidos</label>
        <input v-model="form.surname" type="text" required class="w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Email</label>
        <input v-model="form.email" type="email" required class="w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Idioma</label>
        <select v-model="form.lang" class="w-full border rounded px-3 py-2">
          <option value="es">Español</option>
          <option value="en">English</option>
          <option value="ca">Català</option>
        </select>
      </div>

      <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
      <p v-if="success" class="text-green-600 text-sm">{{ success }}</p>

      <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Guardar cambios
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getProfile, updateProfile } from '../services/profileService'
import { useAuthStore } from '../../auth/store/authStore'

const auth = useAuthStore()

const loading = ref(true)
const error = ref('')
const success = ref('')

const form = ref({
  name: '',
  surname: '',
  email: '',
  lang: 'es',
})

onMounted(async () => {
  try {
    const data = await getProfile()
    const user = data.user
    form.value.name = user.name || ''
    form.value.surname = user.surname || ''
    form.value.email = user.email || ''
    form.value.lang = user.lang || 'es'
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Error al cargar el perfil'
  } finally {
    loading.value = false
  }
})

async function handleUpdate() {
  error.value = ''
  success.value = ''
  try {
    const data = await updateProfile(form.value)
    // Update stored user data
    auth.user = data.user
    localStorage.setItem('user', JSON.stringify(data.user))
    success.value = data.message || 'Perfil actualizado correctamente'
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Error al actualizar el perfil'
  }
}
</script>
