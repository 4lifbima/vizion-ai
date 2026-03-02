<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useHistory } from '../composables/useHistory'
import { useOnlineStatus } from '../composables/useOnlineStatus'

const router = useRouter()
const { history } = useHistory()
const { isOnline } = useOnlineStatus()

const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 12) return 'Selamat Pagi'
  if (h < 15) return 'Selamat Siang'
  if (h < 18) return 'Selamat Sore'
  return 'Selamat Malam'
})

const recentHistory = computed(() => history.value.slice(0, 3))

const tips: { icon: string; text: string }[] = [
  { icon: '💡', text: 'Pastikan pencahayaan cukup untuk hasil terbaik' },
  { icon: '🎯', text: 'Dekatkan kamera ke objek untuk analisis akurat' },
  { icon: '🍎', text: 'Coba foto makanan untuk info nutrisi lengkap' },
  { icon: '🔒', text: 'Foto Anda tidak dikirim ke server kami' },
]
const tip = tips[Math.floor(Math.random() * tips.length)]!

const mounted = ref(false)
onMounted(() => setTimeout(() => { mounted.value = true }, 100))

function getTypeIcon(type: string) {
  if (type === 'food') return '🍽️'
  if (type === 'object') return '📦'
  return '🔍'
}

function formatDate(ts: number) {
  const d = new Date(ts)
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
}
</script>

<template>
  <div class="min-h-screen pb-24 bg-white">

    <!-- Header -->
    <div class="px-5 pt-12 pb-6">
      <div
        class="transition-all duration-500"
        :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
      >
        <p class="text-sm text-gray-400 font-medium">{{ greeting }} 👋</p>
        <h1 class="text-2xl font-bold text-gray-900 mt-0.5" style="font-family: 'Plus Jakarta Sans', sans-serif;">
          VIZION <span class="text-primary">AI</span>
        </h1>
      </div>

      <!-- Offline Banner -->
      <transition name="slide-up">
        <div v-if="!isOnline" class="mt-3 flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3">
          <span class="text-amber-500">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4">
              <path fill-rule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd"/>
            </svg>
          </span>
          <p class="text-xs text-amber-700 font-medium">Mode Offline – Analisis AI tidak tersedia</p>
        </div>
      </transition>
    </div>

    <!-- Hero CTA -->
    <div
      class="mx-5 rounded-3xl p-6 mb-5 relative overflow-hidden transition-all duration-500 delay-100"
      :class="mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'"
      style="background: linear-gradient(135deg, #7733ff 0%, #9966ff 100%);"
    >
      <!-- Decorative circles -->
      <div class="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10"></div>
      <div class="absolute -right-4 bottom-0 w-20 h-20 rounded-full bg-white/5"></div>

      <div class="relative z-10">
        <div class="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
          <svg class="w-7 h-7 text-white" viewBox="0 0 48 48" fill="none">
            <path d="M6 24C6 24 14 10 24 10C34 10 42 24 42 24C42 24 34 38 24 38C14 38 6 24 6 24Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="24" cy="24" r="6" fill="currentColor"/>
            <circle cx="26" cy="22" r="2" fill="white" opacity="0.7"/>
          </svg>
        </div>
        <h2 class="text-white font-bold text-xl mb-1" style="font-family: 'Plus Jakarta Sans', sans-serif;">
          Analisis Objek dengan AI
        </h2>
        <p class="text-white/70 text-sm mb-5">
          Foto objek apapun dan dapatkan analisis mendalam dalam hitungan detik.
        </p>
        <button
          @click="router.push({ name: 'camera' })"
          class="flex items-center gap-2 bg-white text-primary font-bold px-5 py-3 rounded-2xl shadow-lg active:scale-95 transition-all duration-200"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 9a3.75 3.75 0 100 7.5A3.75 3.75 0 0012 9z"/>
            <path fill-rule="evenodd" d="M9.344 3.071a49.52 49.52 0 015.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 01-3 3h-15a3 3 0 01-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 001.11-.71l.822-1.315a2.942 2.942 0 012.332-1.39zM6.75 12.75a5.25 5.25 0 1110.5 0 5.25 5.25 0 01-10.5 0zm12-1.5a.75.75 0 100 1.5.75.75 0 000-1.5z" clip-rule="evenodd"/>
          </svg>
          Buka Kamera
        </button>
      </div>
    </div>

    <!-- Feature Cards -->
    <div
      class="px-5 mb-5 grid grid-cols-2 gap-3 transition-all duration-500 delay-200"
      :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
    >
      <div class="card-bordered p-4" v-for="feat in [
        { icon: '🧠', title: 'AI Vision', desc: 'Deteksi objek akurat' },
        { icon: '🍎', title: 'Info Nutrisi', desc: 'Analisis makanan' },
        { icon: '📚', title: 'Edukatif', desc: 'Penjelasan mendalam' },
        { icon: '🔒', title: 'Privat', desc: 'Data lokal, aman' },
      ]" :key="feat.title">
        <span class="text-2xl block mb-2">{{ feat.icon }}</span>
        <p class="text-sm font-bold text-gray-800">{{ feat.title }}</p>
        <p class="text-xs text-gray-400 mt-0.5">{{ feat.desc }}</p>
      </div>
    </div>

    <!-- Tip of the day -->
    <div
      class="mx-5 mb-5 bg-primary-50 rounded-2xl px-4 py-3.5 flex items-start gap-3 transition-all duration-500 delay-300"
      :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
    >
      <span class="text-xl mt-0.5">{{ tip.icon }}</span>
      <div>
        <p class="text-xs font-bold text-primary mb-0.5">Tips</p>
        <p class="text-xs text-gray-600">{{ tip.text }}</p>
      </div>
    </div>

    <!-- Recent History -->
    <div
      v-if="recentHistory.length > 0"
      class="px-5 transition-all duration-500 delay-[400ms]"
      :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
    >
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-bold text-gray-800">Scan Terakhir</h3>
        <button @click="router.push({ name: 'history' })" class="text-xs text-primary font-semibold">Lihat Semua</button>
      </div>
      <div class="space-y-2.5">
        <div
          v-for="item in recentHistory"
          :key="item.id"
          class="card-bordered p-3.5 flex items-center gap-3 active:scale-98 transition-transform"
          @click="router.push({ name: 'history' })"
        >
          <div class="w-10 h-10 rounded-2xl bg-surface-100 flex items-center justify-center text-xl shrink-0">
            {{ getTypeIcon(item.objectType) }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">{{ item.objectName }}</p>
            <p class="text-xs text-gray-400">{{ formatDate(item.timestamp) }}</p>
          </div>
          <span class="text-xs font-bold" :class="item.confidence >= 80 ? 'text-emerald-500' : 'text-primary'">
            {{ item.confidence }}%
          </span>
        </div>
      </div>
    </div>

    <!-- Empty state if no history -->
    <div v-else class="px-5 py-4 text-center">
      <p class="text-xs text-gray-300">Belum ada riwayat scan. Mulai foto sekarang!</p>
    </div>
  </div>
</template>
