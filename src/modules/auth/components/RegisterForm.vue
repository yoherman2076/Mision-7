<template>
  <section class="w-full md:w-1/2 bg-surface p-12 md:p-16 flex flex-col justify-center">
    <header class="">
      <h2 class="font-montserrat text-headline-md text-on-surface mb-2">Create Account</h2>
      <p class="font-inter text-body-md text-on-surface-variant mb-6">Already have an account? <router-link :to="{ name: 'login' }" class="text-primary font-semibold hover:underline">Log in</router-link></p>
    </header>
    <div class="mx-auto w-full">
      <form @submit.prevent="handleRegister" class="space-y-6">
        <div class="space-y-2">
          <label class="font-inter text-label-md text-on-surface-variant block" for="name">Full Name</label>
          <div class="relative">
            <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50">person</span>
            <input id="name" v-model="form.name" type="text" required class="input-field-light" placeholder="John Doe" />
          </div>
        </div>
        <div class="space-y-2">
          <label class="font-inter text-label-md text-on-surface-variant block" for="email">Email Address</label>
          <div class="relative">
            <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50">mail</span>
            <input id="email" v-model="form.email" type="email" required class="input-field-light" placeholder="john@example.com" />
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-2">
            <label class="font-inter text-label-md text-on-surface-variant block" for="password">Password</label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50">lock</span>
              <input id="password" v-model="form.password" type="password" required class="input-field-light" placeholder="••••••••" />
            </div>
          </div>
          <div class="space-y-2">
            <label class="font-inter text-label-md text-on-surface-variant block" for="confirm_password">Confirm Password</label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50">lock_clock</span>
              <input id="confirm_password" v-model="form.confirmPassword" type="password" required class="input-field-light" placeholder="••••••••" />
            </div>
          </div>
        </div>
        <p v-if="error" class="text-error text-sm font-medium mb-4">{{ error }}</p>
        <button type="submit" class="w-full gradient-primary text-white py-4 px-8 rounded-2xl font-inter text-label-md flex items-center justify-center gap-2 group">
          <span>Join the Flow</span>
          <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/authStore'

const router = useRouter()
const auth = useAuthStore()

const form = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: false,
})

const error = ref('')

async function handleRegister() {
  error.value = ''
  if (form.value.password !== form.value.confirmPassword) {
    error.value = 'Passwords do not match'
    return
  }
  if (!form.value.terms) {
    error.value = 'You must agree to the terms of service'
    return
  }
  try {
    await auth.registerUser({
      name: form.value.name,
      email: form.value.email,
      password: form.value.password,
    })
    router.push('/')
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Error al registrarse'
  }
}
</script>
