<script setup lang="ts">
import { ref, watch } from 'vue'
import { useHistory } from '../composables/useHistory'

const { isEnabled, toggleSaveHistory } = useHistory()

const SETTINGS_KEY = 'vizion_ai_settings'

function loadSetting(key: string, def: any) {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (raw) {
      const s = JSON.parse(raw)
      return s[key] !== undefined ? s[key] : def
    }
  } catch {}
  return def
}

function saveSetting(key: string, value: any) {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    const s = raw ? JSON.parse(raw) : {}
    s[key] = value
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s))
  } catch {}
}

const apiKey = ref<string>(loadSetting('apiKey', ''))
const apiKeyVisible = ref(false)
const saveHistory = ref<boolean>(isEnabled.value)
const apiKeySaved = ref(false)

watch(saveHistory, (val) => {
  toggleSaveHistory(val)
})

function saveApiKey() {
  saveSetting('apiKey', apiKey.value.trim())
  apiKeySaved.value = true
  setTimeout(() => { apiKeySaved.value = false }, 2000)
}

function clearApiKey() {
  apiKey.value = ''
  saveSetting('apiKey', '')
}

const appVersion = '1.0.0'
</script>

<template>
  <div class="min-h-screen bg-surface-50 pb-28">
    <!-- Header -->
    <div class="bg-white px-5 pt-12 pb-5 border-b border-surface-200">
      <h1 class="text-xl font-bold text-gray-900" style="font-family: 'Plus Jakarta Sans', sans-serif;">
        Pengaturan
      </h1>
      <p class="text-sm text-gray-400 mt-0.5">Konfigurasi VIZION AI</p>
    </div>

    <div class="px-5 py-5 space-y-4">

      <!-- API Key Section -->
      <div class="card">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-2xl bg-primary-50 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
              <path fill-rule="evenodd" d="M15.75 1.5a6.75 6.75 0 00-6.651 7.906c.067.39-.032.717-.221.906l-6.5 6.499a3 3 0 00-.878 2.121v2.818c0 .414.336.75.75.75H6a.75.75 0 00.75-.75v-1.5h1.5A.75.75 0 009 19.5V18h1.5a.75.75 0 00.53-.22l2.658-2.658c.19-.189.517-.288.906-.22A6.75 6.75 0 1015.75 1.5zm0 3a.75.75 0 000 1.5A2.25 2.25 0 0118 8.25a.75.75 0 001.5 0 3.75 3.75 0 00-3.75-3.75z" clip-rule="evenodd"/>
            </svg>
          </div>
          <div>
            <h2 class="text-sm font-bold text-gray-800">Gemini API Key</h2>
            <p class="text-xs text-gray-400">Diperlukan untuk analisis AI</p>
          </div>
        </div>

        <!-- API Key state indicator -->
        <div v-if="apiKey" class="flex items-center gap-2 bg-emerald-50 p-3 rounded-2xl mb-3">
          <div class="w-2 h-2 rounded-full bg-emerald-400"></div>
          <p class="text-xs text-emerald-700 font-medium">API Key tersimpan</p>
        </div>
        <div v-else class="flex items-center gap-2 bg-amber-50 p-3 rounded-2xl mb-3">
          <div class="w-2 h-2 rounded-full bg-amber-400"></div>
          <p class="text-xs text-amber-700 font-medium">API Key belum diatur</p>
        </div>

        <!-- Input -->
        <div class="relative">
          <input
            v-model="apiKey"
            :type="apiKeyVisible ? 'text' : 'password'"
            placeholder="Paste API Key Gemini di sini..."
            class="input-field pr-12 text-sm font-mono"
          />
          <button
            @click="apiKeyVisible = !apiKeyVisible"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 active:scale-90 transition-transform"
          >
            <svg v-if="apiKeyVisible" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.53 2.47a.75.75 0 00-1.06 1.06l18 18a.75.75 0 101.06-1.06l-18-18zM22.676 12.553a11.249 11.249 0 01-2.631 4.31l-3.099-3.099a5.25 5.25 0 00-6.71-6.71L7.759 4.577a11.217 11.217 0 014.242-.827c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113z"/>
              <path d="M15.75 12c0 .18-.013.357-.037.53l-4.244-4.243A3.75 3.75 0 0115.75 12zM10.5 13.5a3.75 3.75 0 005.188 1.308l-5.563-5.563A3.75 3.75 0 0010.5 13.5z"/>
              <path d="M10.587 14.785l-4.307-4.307a11.25 11.25 0 00-4.233 5.807.75.75 0 000 .512c1.49 4.467 5.705 7.69 10.675 7.69 1.5 0 2.93-.3 4.233-.838l-3.515-3.514a3.75 3.75 0 01-2.853-5.353z"/>
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 15a3 3 0 100-6 3 3 0 000 6z"/>
              <path fill-rule="evenodd" d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113C21.186 17.023 16.97 20.25 12 20.25c-4.97 0-9.184-3.222-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z" clip-rule="evenodd"/>
            </svg>
          </button>
        </div>

        <div class="flex gap-2 mt-3">
          <button
            @click="saveApiKey"
            class="flex-1 py-3 rounded-2xl font-semibold text-sm transition-all duration-200 active:scale-95"
            :class="apiKeySaved ? 'bg-emerald-500 text-white' : 'bg-primary text-white shadow-primary'"
          >
            {{ apiKeySaved ? '✓ Tersimpan!' : 'Simpan API Key' }}
          </button>
          <button v-if="apiKey" @click="clearApiKey" class="px-4 py-3 rounded-2xl border border-red-200 text-red-400 text-sm font-semibold active:scale-95 transition-transform">
            Hapus
          </button>
        </div>

        <!-- Get API key link -->
        <a
          href="https://aistudio.google.com/app/apikey"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-1.5 mt-3 text-xs text-primary font-medium"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path fill-rule="evenodd" d="M15.75 2.25H21a.75.75 0 01.75.75v5.25a.75.75 0 01-1.5 0V4.81L8.03 17.03a.75.75 0 01-1.06-1.06L19.19 3.75h-3.44a.75.75 0 010-1.5zm-10.5 4.5a1.5 1.5 0 00-1.5 1.5v10.5a1.5 1.5 0 001.5 1.5h10.5a1.5 1.5 0 001.5-1.5V10.5a.75.75 0 011.5 0v8.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V8.25a3 3 0 013-3H13.5a.75.75 0 010 1.5H5.25z" clip-rule="evenodd"/>
          </svg>
          Dapatkan API Key gratis di Google AI Studio
        </a>
      </div>

      <!-- Privacy & Data -->
      <div class="card">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-emerald-600" viewBox="0 0 24 24" fill="currentColor">
              <path fill-rule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clip-rule="evenodd"/>
            </svg>
          </div>
          <div>
            <h2 class="text-sm font-bold text-gray-800">Privasi & Data</h2>
            <p class="text-xs text-gray-400">Kontrol data Anda</p>
          </div>
        </div>

        <!-- Toggle save history -->
        <div class="flex items-center justify-between py-3 border-b border-surface-100">
          <div>
            <p class="text-sm font-semibold text-gray-700">Simpan Riwayat</p>
            <p class="text-xs text-gray-400">Simpan hasil scan secara lokal</p>
          </div>
          <button
            @click="saveHistory = !saveHistory"
            class="relative w-12 h-6 rounded-full transition-all duration-300 focus:outline-none"
            :class="saveHistory ? 'bg-primary' : 'bg-gray-200'"
          >
            <div
              class="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-300"
              :class="saveHistory ? 'translate-x-6' : 'translate-x-0'"
            ></div>
          </button>
        </div>
      </div>

      <!-- About -->
      <div class="card">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center">
            <svg class="w-5 h-5 text-white" viewBox="0 0 48 48" fill="none">
              <path d="M6 24C6 24 14 10 24 10C34 10 42 24 42 24C42 24 34 38 24 38C14 38 6 24 6 24Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
              <circle cx="24" cy="24" r="6" fill="currentColor"/>
              <circle cx="26" cy="22" r="2" fill="white" opacity="0.7"/>
            </svg>
          </div>
          <div>
            <h2 class="text-sm font-bold text-gray-800">VIZION AI</h2>
            <p class="text-xs text-gray-400">Versi {{ appVersion }}</p>
          </div>
        </div>

        <div class="space-y-2 text-xs text-gray-500">
          <p>🔒 Data foto tidak disimpan permanen di server</p>
          <p>🧠 Analisis menggunakan Gemini AI (Google)</p>
          <p>📱 Berjalan optimal di semua perangkat mobile</p>
          <p>⚡ Privasi-first, tidak ada tracking identitas</p>
        </div>

        <div class="mt-4 pt-4 border-t border-surface-100">
          <p class="text-xs text-gray-300 leading-relaxed">
            Informasi yang diberikan bersifat edukatif dan tidak menggantikan saran profesional medis atau teknis. © 2025 VIZION AI
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
