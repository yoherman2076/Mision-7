<template>
  <div class="max-w-2xl mx-auto animate-fadeIn">
    <h1 class="font-montserrat font-bold text-3xl text-on-surface my-3">Account Settings</h1>

    <div v-if="loading" class="glass-card rounded-3xl p-8 text-center">
      <p class="text-on-surface-variant font-inter">Cargando perfil...</p>
    </div>

    <form v-else @submit.prevent="handleUpdate" class="glass-card rounded-3xl p-8 space-y-6">
      <div class="space-y-2">
        <label class="font-inter text-label-sm text-on-surface-variant">Full Name</label>
        <input v-model="form.name" type="text" required class="w-full bg-surface-container-low border border-outline-variant/30 rounded-2xl px-4 py-3 font-inter focus:ring-primary focus:border-primary outline-none transition-all" />
      </div>
      <div class="space-y-2">
        <label class="font-inter text-label-sm text-on-surface-variant">Surname</label>
        <input v-model="form.surname" type="text" required class="w-full bg-surface-container-low border border-outline-variant/30 rounded-2xl px-4 py-3 font-inter focus:ring-primary focus:border-primary outline-none transition-all" />
      </div>
      <div class="space-y-2">
        <label class="font-inter text-label-sm text-on-surface-variant">Email Address</label>
        <input v-model="form.email" type="email" required class="w-full bg-surface-container-low border border-outline-variant/30 rounded-2xl px-4 py-3 font-inter focus:ring-primary focus:border-primary outline-none transition-all" />
      </div>
      <div class="space-y-2">
        <label class="font-inter text-label-sm text-on-surface-variant">Language</label>
        <select v-model="form.lang" class="w-full bg-surface-container-low border border-outline-variant/30 rounded-2xl px-4 py-3 font-inter focus:ring-primary focus:border-primary outline-none transition-all">
          <option value="es">Español</option>
          <option value="en">English</option>
          <option value="ca">Català</option>
        </select>
      </div>

      <p v-if="error" class="text-error text-sm font-medium">{{ error }}</p>
      <p v-if="success" class="text-primary text-sm font-medium">{{ success }}</p>

      <div class="flex justify-end gap-4">
        <button type="button" class="px-8 py-3 rounded-2xl font-semibold text-label-md text-on-surface-variant hover:bg-surface-container-high transition-colors font-inter">Discard Changes</button>
        <button type="submit" class="gradient-primary px-12 py-3 rounded-2xl font-semibold text-label-md text-white shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all font-inter">
          Save Changes
        </button>
      </div>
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
    auth.user = data.user
    localStorage.setItem('user', JSON.stringify(data.user))
    success.value = data.message || 'Perfil actualizado correctamente'
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Error al actualizar el perfil'
  }
}
</script>
