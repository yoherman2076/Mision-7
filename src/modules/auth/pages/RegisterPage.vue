<template>
  <div class="w-full max-w-6xl mx-auto md:px-lg px-4 animate-fadeIn relative z-10">
    <div class="flex flex-col md:flex-row w-full max-h-165 glass-card rounded-3xl overflow-hidden shadow-2xl">
      <section class="w-full md:w-1/2 relative bg-on-surface p-12 flex flex-col justify-between text-surface overflow-hidden">
        <div class="relative z-10">
          <div class="flex items-center gap-2 mb-6">
            <div class="w-16 h-10 gradient-primary rounded-xl flex items-center justify-center">
              <span class="text-white text-2xl font-bold">H76</span>
            </div>
            <span class="font-montserrat text-headline-sm font-bold tracking-tight">Mission 7</span>
          </div>
          <h1 class="font-montserrat text-4xl sm:text-5xl mb-md leading-tight">
            3 O'clock
            <br/>
            <span class="text-secondary-container">Things</span>
          </h1>
          <div class="space-y-5 font-inter max-w-full text-2xl">
            <p class="">
              It's kinda funny how I keep debating<br>
              If someone's shy or if they hate me<br>
              I feel like everyone I know right now<br>
              Is hooking up and getting wasted<br> 
              <span class="text-secondary-container">(Without me)</span><br>
            </p>
            <p>
              And maybe sex is overrated<br>
              But we're too shy to ever say it<br> 
              <span class="text-secondary-container">(Say it)</span><br>
              So we pretend we're all amazing
              It's 3 AM, I should be sleeping<br> 
              <span class="text-secondary-container">(Sleeping)</span><br>
            </p>
          </div>
        </div>
        <div class="absolute -bottom-20 -right-20 w-80 h-80 bg-primary-container rounded-full blur-[100px] opacity-30"></div>
      </section>
      <RegisterForm />
    </div>
  </div>
</template>

<script setup lang="ts">
import RegisterForm from '../components/RegisterForm.vue'
</script>
