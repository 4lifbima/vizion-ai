<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const mounted = ref(false)
onMounted(() => setTimeout(() => { mounted.value = true }, 100))

const features = [
  { icon: '🧠', title: 'AI Vision Analyzer', desc: 'Deteksi objek apapun secara otomatis menggunakan teknologi computer vision mutakhir.' },
  { icon: '🍎', title: 'Analisis Makanan', desc: 'Dapatkan estimasi kandungan gizi, tips konsumsi, dan informasi risiko untuk setiap makanan.' },
  { icon: '📚', title: 'Edukatif & Informatif', desc: 'Penjelasan mendalam dalam bahasa yang mudah dipahami, tanpa klaim berlebihan.' },
  { icon: '🔒', title: 'Privacy-First', desc: 'Foto tidak disimpan permanen. Semua riwayat tersimpan hanya di perangkat Anda.' },
  { icon: '⚡', title: 'Analisis Cepat', desc: 'Hasil analisis AI kurang dari 3 detik. Didukung Gemini 1.5 Flash dari Google.' },
  { icon: '📱', title: 'Mobile-First', desc: 'Dirancang khusus untuk pengalaman mobile yang premium dan nyaman digunakan.' },
]

const techStack = [
  { name: 'Vue.js 3', desc: 'Composition API', color: 'bg-emerald-50 text-emerald-700' },
  { name: 'Tailwind CSS 3', desc: 'Utility-first CSS', color: 'bg-sky-50 text-sky-700' },
  { name: 'Gemini AI', desc: 'NLP & Vision', color: 'bg-primary-50 text-primary' },
  { name: 'Vue Router 4', desc: 'SPA Routing', color: 'bg-amber-50 text-amber-700' },
  { name: 'TypeScript', desc: 'Type safety', color: 'bg-blue-50 text-blue-700' },
  { name: 'SQLite', desc: 'Local-first data', color: 'bg-gray-50 text-gray-600' },
]

const roadmap = [
  { phase: 'MVP', label: 'Phase 1', done: true, items: ['Kamera & Capture', 'Analisis Gemini AI', 'Hasil detail', 'Riwayat lokal'] },
  { phase: 'Phase 2', label: 'Segera', done: false, items: ['Bookmark favorit', 'Export hasil', 'Multi-bahasa'] },
  { phase: 'Phase 3', label: 'Future', done: false, items: ['Mode offline NLP', 'Enkripsi database', 'Personal AI'] },
]
</script>

<template>
  <div class="min-h-screen bg-surface-50 pb-28">

    <!-- Hero Header -->
    <div
      class="relative overflow-hidden px-5 pt-12 pb-8"
      style="background: linear-gradient(135deg, #7733ff 0%, #9966ff 100%);"
    >
      <!-- Decorative circles -->
      <div class="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/10"></div>
      <div class="absolute -left-8 bottom-0 w-32 h-32 rounded-full bg-white/5"></div>

      <div
        class="relative z-10 transition-all duration-500"
        :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
      >
        <!-- Logo -->
        <div class="w-16 h-16 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center mb-5 shadow-lg">
          <svg class="w-9 h-9 text-white" viewBox="0 0 48 48" fill="none">
            <path d="M6 24C6 24 14 10 24 10C34 10 42 24 42 24C42 24 34 38 24 38C14 38 6 24 6 24Z"
              stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="24" cy="24" r="6" fill="currentColor"/>
            <circle cx="26" cy="22" r="2" fill="white" opacity="0.7"/>
            <path d="M38 8L39.5 12L43 13.5L39.5 15L38 19L36.5 15L33 13.5L36.5 12L38 8Z" fill="white" opacity="0.9"/>
          </svg>
        </div>

        <h1 class="text-3xl font-bold text-white mb-1" style="font-family: 'Plus Jakarta Sans', sans-serif;">
          VIZION AI
        </h1>
        <p class="text-white/70 text-sm font-medium mb-3">AI Vision Analyzer · v1.0.0</p>
        <p class="text-white/80 text-sm leading-relaxed max-w-sm">
          Asisten visual AI yang membantu Anda memahami objek di sekitar — informatif, edukatif, dan privacy-first.
        </p>
      </div>
    </div>

    <!-- Content -->
    <div class="px-5 py-5 space-y-5">

      <!-- Features -->
      <div
        class="transition-all duration-500 delay-100"
        :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      >
        <h2 class="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">Fitur Unggulan</h2>
        <div class="space-y-3">
          <div
            v-for="(feat, i) in features"
            :key="feat.title"
            class="card flex items-start gap-4"
            :style="`animation-delay: ${i * 0.05}s`"
          >
            <div class="w-10 h-10 rounded-2xl bg-primary-50 flex items-center justify-center text-xl shrink-0">
              {{ feat.icon }}
            </div>
            <div>
              <p class="text-sm font-bold text-gray-800 mb-0.5">{{ feat.title }}</p>
              <p class="text-xs text-gray-500 leading-relaxed">{{ feat.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Tech Stack -->
      <div
        class="transition-all duration-500 delay-200"
        :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      >
        <h2 class="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">Teknologi</h2>
        <div class="grid grid-cols-2 gap-2.5">
          <div
            v-for="tech in techStack"
            :key="tech.name"
            class="bg-white rounded-2xl border border-surface-200 p-3.5"
          >
            <span :class="['inline-block text-xs font-bold px-2 py-0.5 rounded-lg mb-1.5', tech.color]">
              {{ tech.name }}
            </span>
            <p class="text-xs text-gray-400">{{ tech.desc }}</p>
          </div>
        </div>
      </div>

      <!-- Roadmap -->
      <div
        class="transition-all duration-500 delay-300"
        :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      >
        <h2 class="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">Roadmap</h2>
        <div class="space-y-3">
          <div
            v-for="phase in roadmap"
            :key="phase.phase"
            class="card"
          >
            <div class="flex items-center gap-2 mb-3">
              <span
                class="text-xs font-bold px-2.5 py-1 rounded-full"
                :class="phase.done ? 'bg-emerald-50 text-emerald-600' : 'bg-surface-100 text-gray-400'"
              >
                {{ phase.done ? '✓ ' : '' }}{{ phase.label }}
              </span>
              <span class="text-sm font-bold text-gray-700">{{ phase.phase }}</span>
            </div>
            <ul class="space-y-1.5">
              <li
                v-for="item in phase.items"
                :key="item"
                class="flex items-center gap-2 text-xs"
                :class="phase.done ? 'text-gray-500' : 'text-gray-400'"
              >
                <span class="w-1.5 h-1.5 rounded-full shrink-0" :class="phase.done ? 'bg-emerald-400' : 'bg-gray-300'"></span>
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Disclaimer -->
      <div
        class="bg-amber-50 border border-amber-100 rounded-3xl p-5 transition-all duration-500 delay-[400ms]"
        :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      >
        <div class="flex items-center gap-2 mb-2">
          <span class="text-base">⚠️</span>
          <h3 class="text-sm font-bold text-amber-700">Disclaimer</h3>
        </div>
        <p class="text-xs text-amber-700 leading-relaxed">
          Informasi yang diberikan bersifat edukatif. Tidak menggantikan saran profesional medis, nutrisi, atau teknis lainnya.
        </p>
      </div>

      <!-- CTA -->
      <div
        class="transition-all duration-500 delay-[500ms]"
        :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      >
        <button @click="router.push({ name: 'camera' })" class="btn-primary w-full flex items-center justify-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 9a3.75 3.75 0 100 7.5A3.75 3.75 0 0012 9z"/>
            <path fill-rule="evenodd" d="M9.344 3.071a49.52 49.52 0 015.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 01-3 3h-15a3 3 0 01-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 001.11-.71l.822-1.315a2.942 2.942 0 012.332-1.39zM6.75 12.75a5.25 5.25 0 1110.5 0 5.25 5.25 0 01-10.5 0zm12-1.5a.75.75 0 100 1.5.75.75 0 000-1.5z" clip-rule="evenodd"/>
          </svg>
          Mulai Scan Sekarang
        </button>
      </div>
    </div>
  </div>
</template>
