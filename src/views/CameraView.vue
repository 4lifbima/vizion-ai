<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCamera } from '../composables/useCamera'
import { useAnalysisStore } from '../composables/useAnalysisStore'

const router = useRouter()
const { state: camState, startCamera, stopCamera, flipCamera, capturePhoto } = useCamera()
const { setImage } = useAnalysisStore()

const videoEl = ref<HTMLVideoElement | null>(null)
const capturedDataUrl = ref<string | null>(null)
const isConfirming = ref(false)
const flashActive = ref(false)

onMounted(async () => {
  if (videoEl.value) {
    await startCamera(videoEl.value, 'environment')
  }
})

onUnmounted(() => {
  stopCamera()
})

async function handleCapture() {
  if (!camState.value.isReady || !videoEl.value) return

  // Flash animation
  flashActive.value = true
  setTimeout(() => { flashActive.value = false }, 300)

  const dataUrl = capturePhoto(videoEl.value)
  if (dataUrl) {
    capturedDataUrl.value = dataUrl
    isConfirming.value = true
    stopCamera()
  }
}

function handleRetake() {
  capturedDataUrl.value = null
  isConfirming.value = false
  if (videoEl.value) {
    startCamera(videoEl.value, camState.value.facingMode)
  }
}

function handleConfirm() {
  if (!capturedDataUrl.value) return
  setImage(capturedDataUrl.value)
  router.push({ name: 'analyzing' })
}
</script>

<template>
  <div class="min-h-screen bg-black relative overflow-hidden flex flex-col">

    <!-- Preview / Confirmation state -->
    <template v-if="isConfirming && capturedDataUrl">
      <!-- Captured image preview -->
      <div class="absolute inset-0">
        <img :src="capturedDataUrl" alt="Foto terambil" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-black/30"></div>
      </div>

      <!-- Top bar -->
      <div class="relative z-20 flex items-center justify-between px-5 pt-12 pb-4">
        <button
          @click="handleRetake"
          class="w-10 h-10 rounded-full bg-black/40 backdrop-blur flex items-center justify-center text-white active:scale-90 transition-transform"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
        </button>
        <div class="glass rounded-full px-4 py-1.5">
          <p class="text-gray-700 text-xs font-semibold">Konfirmasi Foto</p>
        </div>
        <div class="w-10"></div>
      </div>

      <!-- Label -->
      <div class="relative z-20 flex-1 flex items-end justify-center pb-12 px-5">
        <div class="w-full space-y-3">
          <div class="glass rounded-2xl px-5 py-4 mb-2">
            <p class="text-center text-sm text-gray-600">
              Pastikan objek terlihat jelas sebelum dianalisis oleh AI.
            </p>
          </div>
          <button @click="handleConfirm" class="btn-primary w-full text-center flex items-center justify-center gap-2 text-base">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path fill-rule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813A3.75 3.75 0 007.466 7.89l.813-2.846A.75.75 0 019 4.5z" clip-rule="evenodd"/>
            </svg>
            Analisis dengan AI
          </button>
          <button @click="handleRetake" class="btn-secondary w-full text-center bg-white/80 border-white/50">
            Foto Ulang
          </button>
        </div>
      </div>
    </template>

    <!-- Camera Live View -->
    <template v-else>
      <!-- Flash effect -->
      <div
        v-if="flashActive"
        class="absolute inset-0 z-50 bg-white pointer-events-none"
        style="animation: fadeIn 0.1s ease; opacity: 0.8"
      ></div>

      <!-- Video -->
      <div class="absolute inset-0">
        <video
          ref="videoEl"
          autoplay
          playsinline
          muted
          class="w-full h-full object-cover"
          :class="camState.facingMode === 'user' ? '-scale-x-100' : ''"
        ></video>
        <div class="absolute inset-0 bg-black/10"></div>
      </div>

      <!-- Top bar -->
      <div class="relative z-20 flex items-center justify-between px-5 pt-12 pb-4">
        <button
          @click="router.back()"
          class="w-10 h-10 rounded-full bg-black/40 backdrop-blur flex items-center justify-center text-white active:scale-90 transition-transform"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
        </button>

        <div class="glass rounded-full px-4 py-1.5">
          <p class="text-gray-700 text-xs font-semibold">
            {{ camState.isReady ? '📷 Kamera Aktif' : 'Memuat Kamera...' }}
          </p>
        </div>

        <!-- Flip camera -->
        <button
          @click="() => { if(videoEl) flipCamera() }"
          class="w-10 h-10 rounded-full bg-black/40 backdrop-blur flex items-center justify-center text-white active:scale-90 active:rotate-180 transition-all duration-300"
          :disabled="!camState.isReady"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path fill-rule="evenodd" d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H5.498a.75.75 0 00-.75.75v3.498a.75.75 0 001.5 0v-1.630l.315.309a7 7 0 0011.712-3.138.75.75 0 00-1.464-.317zm1.094-7.55a.75.75 0 00-1.408.036 7 7 0 01-11.78 3.233l-.31-.31h2.433a.75.75 0 000-1.5H2.997a.75.75 0 00-.75.75v3.498a.75.75 0 001.5 0v-1.634l.314.31a8.5 8.5 0 0014.296-3.923.75.75 0 00-.951-1.46z" clip-rule="evenodd"/>
          </svg>
        </button>
      </div>

      <!-- Camera guide frame -->
      <div class="relative z-10 flex-1 flex items-center justify-center">
        <template v-if="camState.error">
          <!-- Error state -->
          <div class="mx-6 glass rounded-3xl p-6 text-center">
            <div class="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-red-400" viewBox="0 0 24 24" fill="currentColor">
                <path fill-rule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd"/>
              </svg>
            </div>
            <h3 class="text-gray-800 font-bold mb-2">Akses Kamera Gagal</h3>
            <p class="text-gray-500 text-sm mb-4 leading-relaxed">{{ camState.error }}</p>

            <!-- HTTPS hint untuk HP di jaringan lokal -->
            <div
              v-if="camState.error.includes('HTTPS')"
              class="bg-amber-50 rounded-2xl p-3 mb-4 text-left"
            >
              <p class="text-xs font-bold text-amber-700 mb-1.5">💡 Cara Mengatasinya:</p>
              <ol class="text-xs text-amber-700 space-y-1 pl-3 list-decimal">
                <li>Buka di Chrome HP → ketik di address bar:<br><code class="bg-amber-100 px-1 rounded font-mono">chrome://flags/#unsafely-treat-insecure-origin-as-secure</code></li>
                <li>Tambahkan URL aplikasi ini, lalu <strong>Relaunch</strong></li>
                <li>Atau akses via <strong>localhost</strong> di komputer langsung</li>
              </ol>
            </div>

            <button
              @click="() => { if(videoEl) startCamera(videoEl, 'environment') }"
              class="btn-primary text-sm px-6 py-2.5 w-full"
            >
              Coba Lagi
            </button>
          </div>
        </template>

        <template v-else-if="!camState.isReady">
          <!-- Loading -->
          <div class="flex flex-col items-center gap-4">
            <div class="w-12 h-12 rounded-full border-2 border-white/30 border-t-white animate-spin"></div>
            <p class="text-white/80 text-sm font-medium">Menghidupkan kamera...</p>
          </div>
        </template>

        <!-- Viewfinder guide corners -->
        <template v-else>
          <div class="relative w-72 h-72">
            <!-- Corners -->
            <div class="absolute top-0 left-0 w-8 h-8 border-t-3 border-l-3 border-primary rounded-tl-lg" style="border-width: 3px 0 0 3px; border-radius: 8px 0 0 0;"></div>
            <div class="absolute top-0 right-0 w-8 h-8" style="border-width: 3px 3px 0 0; border-style: solid; border-color: #7733ff; border-radius: 0 8px 0 0;"></div>
            <div class="absolute bottom-0 left-0 w-8 h-8" style="border-width: 0 0 3px 3px; border-style: solid; border-color: #7733ff; border-radius: 0 0 0 8px;"></div>
            <div class="absolute bottom-0 right-0 w-8 h-8" style="border-width: 0 3px 3px 0; border-style: solid; border-color: #7733ff; border-radius: 0 0 8px 0;"></div>
            <!-- Scan line -->
            <div class="absolute left-4 right-4 h-px bg-primary/60 animate-bounce-soft" style="top: 50%"></div>
          </div>
          <p class="absolute bottom-8 text-white/60 text-xs font-medium">Arahkan ke objek yang ingin dianalisis</p>
        </template>
      </div>

      <!-- Bottom controls -->
      <div class="relative z-20 flex items-center justify-center gap-8 px-8 pt-4 pb-12">
        <!-- Gallery placeholder -->
        <div class="w-14 h-14 rounded-2xl bg-black/30 border border-white/20 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-white/60" viewBox="0 0 24 24" fill="currentColor">
            <path fill-rule="evenodd" d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" clip-rule="evenodd"/>
          </svg>
        </div>

        <!-- Shutter button -->
        <button
          @click="handleCapture"
          :disabled="!camState.isReady"
          class="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-lg active:scale-90 transition-all duration-150 disabled:opacity-40"
        >
          <div class="w-16 h-16 rounded-full border-4 border-gray-200 bg-white"></div>
        </button>

        <!-- Flip button (mobile) -->
        <button
          @click="() => { if(videoEl) flipCamera() }"
          :disabled="!camState.isReady"
          class="w-14 h-14 rounded-2xl bg-black/30 border border-white/20 flex items-center justify-center text-white active:scale-90 transition-transform disabled:opacity-40"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path fill-rule="evenodd" d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H5.498a.75.75 0 00-.75.75v3.498a.75.75 0 001.5 0v-1.630l.315.309a7 7 0 0011.712-3.138.75.75 0 00-1.464-.317zm1.094-7.55a.75.75 0 00-1.408.036 7 7 0 01-11.78 3.233l-.31-.31h2.433a.75.75 0 000-1.5H2.997a.75.75 0 00-.75.75v3.498a.75.75 0 001.5 0v-1.634l.314.31a8.5 8.5 0 0014.296-3.923.75.75 0 00-.951-1.46z" clip-rule="evenodd"/>
          </svg>
        </button>
      </div>
    </template>
  </div>
</template>
