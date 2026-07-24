<template>
  <div class="animate-fadeIn">
    <section class="text-center py-16 lg:py-24">
      <h1 class="font-montserrat font-bold text-5xl sm:text-6xl lg:text-7xl text-on-surface leading-tight">
        Welcome to la Mision 7
      </h1>
      <p class="mt-4 text-lg sm:text-xl text-on-surface-variant font-inter max-w-2xl mx-auto">
        Mision 7, Backend, log in funcional, CRUD y roles.
      </p>
      <div class="mt-8 flex flex-wrap justify-center gap-4">
        <router-link
          :to="{ name: 'dashboard' }"
          class="gradient-primary text-on-primary font-semibold font-inter px-8 py-3 rounded-full hover:opacity-90 transition-all duration-200 animate-pulse-glow"
        >
          Ir al Dashboard
        </router-link>
        <router-link
          :to="{ name: 'profile' }"
          class="glass-card text-on-surface font-semibold font-inter px-8 py-3 rounded-full hover:bg-surface-dim/50 transition-all duration-200"
        >
          Ir a mi Perfil
        </router-link>
      </div>
    </section>

    <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-16">
      <div
        v-for="card in featureCards"
        :key="card.title"
        class="glass-card rounded-xl p-6 hover:shadow-lg transition-all duration-300 animate-slideUp"
      >
        <div class="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-4">
          <span class="text-on-primary text-xl font-bold">{{ card.icon }}</span>
        </div>
        <h3 class="font-montserrat font-bold text-lg text-on-surface mb-2">{{ card.title }}</h3>
        <p class="text-on-surface-variant text-sm font-inter">{{ card.description }}</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const featureCards = [
  { icon: 'G', title: 'Yendo A La Casa de Damián', description: 'Yendo un weekend a lo de Damián Tenía urgencia de hablar con el man Caminé porque pinché mi van Vi una mina de la que soy fan Una que sale por el canal Sony En una serie que está con un pony Y en mi casa del barrio Marconi Siempre la veo tomándome un Johnny' },
  { icon: 'O', title: 'Oh Lord', description: "Julian, it's a hungry worldThey're gonna eat you alive son, yeahOh, Julian, when their fangs sink inI'll stitch you but then I gotta throw you back in, ohhYou just try and sleep, even though you're aloneYou just close your eyes boy, and dream of homeAnd light is always on, you just keep that in mindWhen you wake in the morning, you'll be satisfied" },
  { icon: 'D', title: 'Do Ya Wanna Taste It', description: 'Do ya really wanna Do ya really wanna taste it? Get it on (get on top) Make a move extreme (make a pose) Make a shortcut to your dreams Float straight to the stars on that flying thing' },
]
</script>
