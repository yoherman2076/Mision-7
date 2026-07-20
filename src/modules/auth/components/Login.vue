<template>
  <div>
    <h2>Iniciar Sesión</h2>
    <form @submit.prevent="handleLogin">
      <div>
        <label for="email">Email</label>
        <input id="email" v-model="email" type="email" required />
      </div>
      <div>
        <label for="password">Contraseña</label>
        <input id="password" v-model="password" type="password" required />
      </div>
      <p v-if="error" style="color: red">{{ error }}</p>
      <button type="submit">Iniciar Sesión</button>
    </form>
    <router-link :to="{ name: 'register' }">¿No tienes cuenta? Regístrate</router-link>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../../../services/axios'

const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')

async function handleLogin() {
  error.value = ''
  try {
    const response = await api.post('/auth/login', {
      email: email.value,
      password: password.value,
    })
    localStorage.setItem('token', response.data.token)
    router.push('/')
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Error al iniciar sesión'
  }
}
</script>
