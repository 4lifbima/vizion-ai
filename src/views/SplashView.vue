<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const visible = ref(false)
const showContent = ref(false)

onMounted(() => {
  setTimeout(() => { visible.value = true }, 100)
  setTimeout(() => { showContent.value = true }, 400)
  // Auto navigate to home after 3s
  setTimeout(() => {
    router.replace({ name: 'home' })
  }, 3200)
})
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-white">
    <!-- Animated background orbs -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        class="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-10 animate-pulse-slow"
        style="background: #7733ff; filter: blur(60px);"
      ></div>
      <div
        class="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-8"
        style="background: #9966ff; filter: blur(80px); animation: float 4s ease-in-out infinite;"
      ></div>
      <div
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-5"
        style="background: #7733ff; filter: blur(100px);"
      ></div>
    </div>

    <!-- Content -->
    <div
      class="relative z-10 flex flex-col items-center transition-all duration-700"
      :class="showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
    >
      <!-- Logo Icon -->
      <div class="relative mb-8">
        <!-- Radar rings -->
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="w-24 h-24 rounded-full border-2 border-primary/20 animate-radar"></div>
        </div>
        <div class="absolute inset-0 flex items-center justify-center" style="animation-delay: 0.5s">
          <div class="w-32 h-32 rounded-full border border-primary/10 animate-radar"></div>
        </div>

        <!-- Main logo circle -->
        <div class="relative w-24 h-24 rounded-3xl bg-primary flex items-center justify-center shadow-primary-lg">
          <svg class="w-12 h-12 text-white" viewBox="0 0 48 48" fill="none">
            <!-- Eye/Vision icon -->
            <path d="M6 24C6 24 14 10 24 10C34 10 42 24 42 24C42 24 34 38 24 38C14 38 6 24 6 24Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="24" cy="24" r="6" fill="currentColor"/>
            <circle cx="26" cy="22" r="2" fill="white" opacity="0.6"/>
            <!-- AI sparkle -->
            <path d="M38 8L39.5 12L43 13.5L39.5 15L38 19L36.5 15L33 13.5L36.5 12L38 8Z" fill="currentColor"/>
          </svg>
        </div>
      </div>

      <!-- App Name -->
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 mb-2" style="font-family: 'Plus Jakarta Sans', sans-serif;">
        VIZION <span class="text-primary">AI</span>
      </h1>
      <p class="text-gray-400 text-sm font-medium">AI Vision Analyzer</p>

      <!-- Loading dots -->
      <div class="flex gap-1.5 mt-12">
        <div v-for="i in 3" :key="i"
          class="w-2 h-2 rounded-full bg-primary animate-bounce"
          :style="`animation-delay: ${(i - 1) * 0.15}s`"
        ></div>
      </div>
    </div>

    <!-- Version -->
    <p class="absolute bottom-8 text-xs text-gray-300 font-medium">v1.0.0 · Privacy-First AI</p>
  </div>
</template>
