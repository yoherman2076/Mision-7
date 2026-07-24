<template>
  <div class="animate-fadeIn">
    <h1 
      class="font-montserrat font-bold text-3xl text-on-surface my-8"
    >
      Dashboard
    </h1>

    <h1
      class="font-montserrat text-7xl flex justify-center mx-4 my-8"
    >
      SOY UN DASHBOARD
    </h1>
  </div>
</template>

<script setup lang="ts">
const stats = [
  { label: 'Usuarios activos', value: '128' },
  { label: 'Roles creados', value: '7' },
  { label: 'Sesiones hoy', value: '43' },
  { label: 'Tasa de éxito', value: '98%' },
]
</script>
