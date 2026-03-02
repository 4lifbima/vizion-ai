<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAnalysisStore } from '../composables/useAnalysisStore'
import { useHistory } from '../composables/useHistory'
import ConfidenceScore from '../components/ConfidenceScore.vue'

const router = useRouter()
const { capturedImageDataUrl, analysisResult, analysisError, clear } = useAnalysisStore()
const { addItem, isEnabled } = useHistory()

const result = computed(() => analysisResult.value)
const error = computed(() => analysisError.value)
const image = computed(() => capturedImageDataUrl.value)

const saved = ref(false)
const mounted = ref(false)

onMounted(() => {
  setTimeout(() => { mounted.value = true }, 100)
  // Auto-save to history
  if (result.value && isEnabled.value && !saved.value) {
    addItem({
      objectName: result.value.objectName,
      objectType: result.value.objectType,
      description: result.value.summary,
      confidence: result.value.confidence,
      imageDataUrl: image.value || undefined,
      analysisData: {
        summary: result.value.summary,
        details: result.value.details,
        risks: result.value.risks,
        tips: result.value.tips,
        nutrition: result.value.nutrition,
      }
    })
    saved.value = true
  }
})

function goCamera() {
  clear()
  router.push({ name: 'camera' })
}

function goHome() {
  clear()
  router.push({ name: 'home' })
}

function getTypeIcon(type: string) {
  if (type === 'food') return '🍽️'
  if (type === 'object') return '📦'
  return '🔍'
}

function getTypeLabel(type: string) {
  if (type === 'food') return 'Makanan'
  if (type === 'object') return 'Objek'
  return 'Lainnya'
}

function getTypeBadgeClass(type: string) {
  if (type === 'food') return 'badge-success'
  if (type === 'object') return 'badge-primary'
  return 'bg-gray-100 text-gray-600 badge'
}
</script>

<template>
  <div class="min-h-screen bg-surface-50 pb-28">
    <!-- Error State -->
    <div v-if="error && !result" class="flex flex-col min-h-screen items-center justify-center px-8 text-center">
      <div class="w-20 h-20 rounded-3xl bg-red-50 flex items-center justify-center mx-auto mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 text-red-400" viewBox="0 0 24 24" fill="currentColor">
          <path fill-rule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd"/>
        </svg>
      </div>
      <h2 class="text-xl font-bold text-gray-800 mb-2">Analisis Gagal</h2>
      <p class="text-gray-500 text-sm mb-8">{{ error }}</p>
      <div class="space-y-3 w-full max-w-xs">
        <button @click="goCamera" class="btn-primary w-full">Coba Lagi</button>
        <button @click="router.push({ name: 'settings' })" class="btn-secondary w-full">Pengaturan API Key</button>
        <button @click="goHome" class="text-gray-400 text-sm mx-auto block">Kembali ke Beranda</button>
      </div>
    </div>

    <!-- No Data -->
    <div v-else-if="!result" class="flex flex-col min-h-screen items-center justify-center px-8 text-center">
      <p class="text-gray-400 text-sm mb-6">Tidak ada data analisis.</p>
      <button @click="goCamera" class="btn-primary">Mulai Scan</button>
    </div>

    <!-- Result -->
    <div v-else class="transition-all duration-500" :class="mounted ? 'opacity-100' : 'opacity-0'">
      <!-- Header image -->
      <div class="relative">
        <div class="w-full aspect-[4/3] bg-gray-100 overflow-hidden">
          <img
            v-if="image"
            :src="image"
            alt="Foto analisis"
            class="w-full h-full object-cover"
          />
          <div v-else class="w-full h-full flex items-center justify-center">
            <span class="text-6xl">{{ getTypeIcon(result.objectType) }}</span>
          </div>
        </div>
        <!-- Gradient overlay -->
        <div class="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>

        <!-- Back button -->
        <button
          @click="goHome"
          class="absolute top-12 left-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur flex items-center justify-center text-white active:scale-90 transition-transform"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
        </button>

        <!-- Saved badge -->
        <div v-if="saved && isEnabled" class="absolute top-12 right-4 glass rounded-full px-3 py-1">
          <p class="text-xs text-gray-700 font-medium">✓ Tersimpan</p>
        </div>
      </div>

      <!-- Content -->
      <div class="px-5 -mt-4 space-y-4">

        <!-- Title card -->
        <div class="card animate-slide-up">
          <div class="flex items-start justify-between gap-3">
            <div class="flex-1">
              <div class="flex flex-wrap items-center gap-2 mb-2">
                <span :class="getTypeBadgeClass(result.objectType)">
                  {{ getTypeIcon(result.objectType) }} {{ getTypeLabel(result.objectType) }}
                </span>
                <div v-for="tag in result.tags.slice(0, 2)" :key="tag" class="badge bg-surface-100 text-gray-500">
                  {{ tag }}
                </div>
              </div>
              <h1 class="text-2xl font-bold text-gray-900" style="font-family: 'Plus Jakarta Sans', sans-serif;">
                {{ result.objectName }}
              </h1>
            </div>
            <div class="text-3xl shrink-0">{{ getTypeIcon(result.objectType) }}</div>
          </div>

          <!-- Confidence -->
          <div class="mt-4 pt-4 border-t border-surface-100">
            <ConfidenceScore :score="result.confidence" />
          </div>
        </div>

        <!-- Summary -->
        <div class="card animate-slide-up" style="animation-delay: 0.1s">
          <h2 class="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">Ringkasan</h2>
          <p class="text-gray-700 text-sm leading-relaxed">{{ result.summary }}</p>
        </div>

        <!-- Nutrition (jika makanan) -->
        <div v-if="result.objectType === 'food' && result.nutrition" class="card animate-slide-up" style="animation-delay: 0.15s">
          <h2 class="text-sm font-bold text-gray-400 uppercase tracking-wide mb-4">
            📊 Estimasi Kandungan Gizi
          </h2>
          <div class="grid grid-cols-2 gap-3">
            <div v-for="(value, key) in result.nutrition" :key="key"
              class="bg-surface-50 rounded-2xl p-3 text-center"
            >
              <p class="text-xs text-gray-400 mb-1 capitalize">
                {{ key === 'calories' ? '🔥 Kalori' : key === 'protein' ? '💪 Protein' : key === 'carbs' ? '🌾 Karbohidrat' : '🧈 Lemak' }}
              </p>
              <p class="text-sm font-bold text-gray-800">{{ value }}</p>
            </div>
          </div>
        </div>

        <!-- Detail -->
        <div v-if="result.details" class="card animate-slide-up" style="animation-delay: 0.2s">
          <h2 class="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">
            📚 Penjelasan Detail
          </h2>
          <p class="text-gray-700 text-sm leading-relaxed">{{ result.details }}</p>
        </div>

        <!-- Risks -->
        <div v-if="result.risks" class="animate-slide-up" style="animation-delay: 0.25s">
          <div class="bg-amber-50 border border-amber-100 rounded-3xl p-5">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-sm">⚠️</span>
              <h2 class="text-sm font-bold text-amber-700">Perlu Diperhatikan</h2>
            </div>
            <p class="text-amber-800 text-sm leading-relaxed">{{ result.risks }}</p>
          </div>
        </div>

        <!-- Tips -->
        <div v-if="result.tips" class="animate-slide-up" style="animation-delay: 0.3s">
          <div class="bg-emerald-50 border border-emerald-100 rounded-3xl p-5">
            <div class="flex items-center gap-2 mb-3">
              <span class="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-sm">💡</span>
              <h2 class="text-sm font-bold text-emerald-700">Tips Bijak</h2>
            </div>
            <p class="text-emerald-800 text-sm leading-relaxed">{{ result.tips }}</p>
          </div>
        </div>

        <!-- Tags -->
        <div v-if="result.tags?.length" class="animate-slide-up" style="animation-delay: 0.35s">
          <div class="flex flex-wrap gap-2">
            <span v-for="tag in result.tags" :key="tag" class="badge badge-primary">
              #{{ tag }}
            </span>
          </div>
        </div>

        <!-- Disclaimer -->
        <div class="bg-surface-100 rounded-2xl px-4 py-3 animate-slide-up" style="animation-delay: 0.4s">
          <p class="text-xs text-gray-400 leading-relaxed">
            ℹ️ Informasi ini bersifat edukatif dan tidak menggantikan saran profesional medis atau teknis.
          </p>
        </div>

        <!-- Actions -->
        <div class="space-y-3 animate-slide-up" style="animation-delay: 0.45s">
          <button @click="goCamera" class="btn-primary w-full flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 9a3.75 3.75 0 100 7.5A3.75 3.75 0 0012 9z"/>
              <path fill-rule="evenodd" d="M9.344 3.071a49.52 49.52 0 015.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 01-3 3h-15a3 3 0 01-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 001.11-.71l.822-1.315a2.942 2.942 0 012.332-1.39zM6.75 12.75a5.25 5.25 0 1110.5 0 5.25 5.25 0 01-10.5 0zm12-1.5a.75.75 0 100 1.5.75.75 0 000-1.5z" clip-rule="evenodd"/>
            </svg>
            Scan Lagi
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
