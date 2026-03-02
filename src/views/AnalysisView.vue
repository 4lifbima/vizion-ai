<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useGeminiAI } from '../composables/useGeminiAI'
import { useAnalysisStore } from '../composables/useAnalysisStore'
import { useOnlineStatus } from '../composables/useOnlineStatus'

const router = useRouter()
const { analyzeImage, error } = useGeminiAI()
const { capturedImageDataUrl, setResult, setError } = useAnalysisStore()
const { isOnline } = useOnlineStatus()

const SETTINGS_KEY = 'vizion_ai_settings'
const statusMsg = ref('Mempersiapkan analisis...')
const progress = ref(0)
const dot = ref(0)

const steps = [
  'Mempersiapkan analisis...',
  'Mengidentifikasi objek...',
  'Menghitung confidence score...',
  'Menganalisis dengan Gemini AI...',
  'Menyusun laporan...',
]

function getApiKey(): string {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (raw) {
      const s = JSON.parse(raw)
      return s.apiKey || ''
    }
  } catch {}
  return ''
}

onMounted(async () => {
  if (!capturedImageDataUrl.value) {
    router.replace({ name: 'camera' })
    return
  }

  if (!isOnline.value) {
    setError('Tidak ada koneksi internet. Analisis AI membutuhkan koneksi aktif.')
    router.replace({ name: 'result' })
    return
  }

  const apiKey = getApiKey()
  if (!apiKey) {
    setError('API Key Gemini belum diatur. Silakan masuk ke Pengaturan dan masukan API Key Anda.')
    router.replace({ name: 'result' })
    return
  }

  // Animate progress
  let stepIdx = 0
  const interval = setInterval(() => {
    if (stepIdx < steps.length - 1) {
      stepIdx++
      statusMsg.value = steps[stepIdx] as string
      progress.value = Math.min(85, (stepIdx / (steps.length - 1)) * 85)
    }
  }, 800)

  // Dot animation
  const dotInterval = setInterval(() => {
    dot.value = (dot.value + 1) % 4
  }, 300)

  try {
    const result = await analyzeImage(capturedImageDataUrl.value, apiKey)
    clearInterval(interval)
    clearInterval(dotInterval)

    if (result) {
      progress.value = 100
      statusMsg.value = 'Analisis selesai!'
      setResult(result)
      setTimeout(() => router.replace({ name: 'result' }), 600)
    } else {
      setError(error.value || 'Analisis gagal. Silakan coba lagi.')
      router.replace({ name: 'result' })
    }
  } catch (e: any) {
    clearInterval(interval)
    clearInterval(dotInterval)
    setError(e.message || 'Terjadi kesalahan. Silakan coba lagi.')
    router.replace({ name: 'result' })
  }
})
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col items-center justify-center px-8 relative overflow-hidden">
    <!-- Background glow -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full opacity-10"
        style="background: #7733ff; filter: blur(80px); animation: pulse 2s ease-in-out infinite;"></div>
    </div>

    <!-- Preview thumbnail -->
    <div class="relative z-10 mb-10">
      <div class="relative">
        <!-- Radar rings around image -->
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="w-44 h-44 rounded-full border border-primary/20 animate-radar"></div>
        </div>
        <div class="absolute inset-0 flex items-center justify-center" style="animation-delay:0.6s">
          <div class="w-56 h-56 rounded-full border border-primary/10 animate-radar"></div>
        </div>

        <div class="w-36 h-36 rounded-3xl overflow-hidden border-4 border-primary/20 shadow-primary relative">
          <img
            v-if="capturedImageDataUrl"
            :src="capturedImageDataUrl"
            alt="Foto"
            class="w-full h-full object-cover"
          />
          <!-- Scan line overlay -->
          <div class="absolute inset-0 overflow-hidden">
            <div
              class="absolute left-0 right-0 h-0.5 bg-primary/50"
              style="animation: scanLine 2s linear infinite;"
            ></div>
          </div>
        </div>

        <!-- AI badge -->
        <div class="absolute -bottom-2 -right-2 bg-primary text-white rounded-full w-9 h-9 flex items-center justify-center shadow-primary text-base">
          🧠
        </div>
      </div>
    </div>

    <!-- Status -->
    <div class="relative z-10 text-center mb-8 w-full">
      <h2 class="text-xl font-bold text-gray-900 mb-1" style="font-family: 'Plus Jakarta Sans', sans-serif;">
        Menganalisis Gambar
      </h2>
      <p class="text-gray-400 text-sm min-h-[20px]">
        {{ statusMsg }}<span v-for="i in dot" :key="i">.</span>
      </p>
    </div>

    <!-- Progress bar -->
    <div class="relative z-10 w-full max-w-xs">
      <div class="w-full h-2 bg-surface-100 rounded-full overflow-hidden">
        <div
          class="h-full bg-primary rounded-full transition-all duration-700 ease-out"
          :style="{ width: `${progress}%` }"
        ></div>
      </div>
      <div class="flex justify-between mt-2">
        <span class="text-xs text-gray-300">Gemini AI</span>
        <span class="text-xs text-primary font-semibold">{{ progress }}%</span>
      </div>
    </div>

    <!-- Disclaimer -->
    <p class="absolute bottom-12 text-center text-xs text-gray-300 px-8">
      Gambar Anda dianalisis secara sementara dan tidak disimpan permanen.
    </p>
  </div>
</template>

<style scoped>
@keyframes scanLine {
  0% { top: 0; }
  100% { top: 100%; }
}
</style>
