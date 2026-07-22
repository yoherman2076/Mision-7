<template>
  <div class="flex items-center justify-center min-h-screen">
    <div class="w-full max-w-md p-6 bg-white rounded shadow">
      <h2 class="text-2xl font-bold mb-6 text-center">Registrarse</h2>
      <p class="text-gray-600 text-sm mb-4">
        El registro público no está disponible. Contacta con un administrador para crear tu cuenta.
      </p>
      <p class="mt-4 text-center text-sm">
        ¿Ya tienes cuenta?
        <router-link :to="{ name: 'login' }" class="text-blue-600 underline">
          Inicia sesión
        </router-link>
      </p>
    </div>
  </div>
</template>
