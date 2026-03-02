<script setup lang="ts">
import { ref, computed } from 'vue'
import { useHistory } from '../composables/useHistory'
import ConfidenceScore from '../components/ConfidenceScore.vue'

const { history, removeItem, clearAll } = useHistory()

const searchQuery = ref('')
const filterType = ref<'all' | 'food' | 'object' | 'other'>('all')
const showDeleteConfirm = ref(false)
const expandedId = ref<string | null>(null)

const filtered = computed(() => {
  let list = history.value
  if (filterType.value !== 'all') {
    list = list.filter(h => h.objectType === filterType.value)
  }
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(h =>
      h.objectName.toLowerCase().includes(q) ||
      h.analysisData.summary.toLowerCase().includes(q)
    )
  }
  return list
})

function toggleExpand(id: string) {
  expandedId.value = expandedId.value === id ? null : id
}

function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString('id-ID', {
    weekday: 'short', day: 'numeric', month: 'short',
    year: 'numeric', hour: '2-digit', minute: '2-digit'
  })
}

function getTypeIcon(type: string) {
  if (type === 'food') return '🍽️'
  if (type === 'object') return '📦'
  return '🔍'
}

function getTypeBg(type: string) {
  if (type === 'food') return 'bg-emerald-50'
  if (type === 'object') return 'bg-primary-50'
  return 'bg-gray-50'
}
</script>

<template>
  <div class="min-h-screen bg-surface-50 pb-28">
    <!-- Header -->
    <div class="bg-white px-5 pt-12 pb-4 border-b border-surface-200">
      <div class="flex items-center justify-between mb-4">
        <h1 class="text-xl font-bold text-gray-900" style="font-family: 'Plus Jakarta Sans', sans-serif;">
          Riwayat Scan
        </h1>
        <button
          v-if="history.length > 0"
          @click="showDeleteConfirm = true"
          class="text-xs text-red-400 font-semibold px-3 py-1.5 rounded-xl border border-red-200 active:scale-95 transition-transform"
        >
          Hapus Semua
        </button>
      </div>

      <!-- Search -->
      <div class="relative">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" viewBox="0 0 24 24" fill="currentColor">
          <path fill-rule="evenodd" d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.28l4.69 4.69a.75.75 0 11-1.06 1.06l-4.69-4.69A8.25 8.25 0 012.25 10.5z" clip-rule="evenodd"/>
        </svg>
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Cari riwayat..."
          class="input-field pl-10 text-sm"
        />
      </div>

      <!-- Filters -->
      <div class="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide">
        <button
          v-for="f in [
            { key: 'all', label: 'Semua' },
            { key: 'food', label: '🍽️ Makanan' },
            { key: 'object', label: '📦 Objek' },
            { key: 'other', label: '🔍 Lainnya' },
          ]"
          :key="f.key"
          @click="filterType = f.key as any"
          class="shrink-0 text-xs font-semibold px-4 py-1.5 rounded-full border transition-all duration-200 active:scale-95"
          :class="filterType === f.key
            ? 'bg-primary text-white border-primary shadow-primary'
            : 'bg-white text-gray-500 border-surface-200'"
        >
          {{ f.label }}
        </button>
      </div>
    </div>

    <!-- Empty state -->
    <div v-if="filtered.length === 0" class="flex flex-col items-center justify-center py-20 px-8 text-center">
      <div class="w-20 h-20 rounded-3xl bg-surface-100 flex items-center justify-center text-4xl mb-5">
        {{ searchQuery ? '🔍' : '📂' }}
      </div>
      <h3 class="text-gray-600 font-semibold mb-1">
        {{ searchQuery ? 'Tidak ada hasil' : 'Belum ada riwayat' }}
      </h3>
      <p class="text-gray-400 text-sm">
        {{ searchQuery ? 'Coba kata kunci lain.' : 'Mulai scan objek untuk melihat riwayat di sini.' }}
      </p>
    </div>

    <!-- History list -->
    <div v-else class="px-5 py-4 space-y-3">
      <div
        v-for="item in filtered"
        :key="item.id"
        class="card overflow-hidden cursor-pointer"
        :class="expandedId === item.id ? 'ring-2 ring-primary/20' : ''"
        @click="toggleExpand(item.id)"
      >
        <!-- Main row -->
        <div class="flex items-center gap-3">
          <!-- Image or icon -->
          <div :class="['w-14 h-14 rounded-2xl overflow-hidden flex items-center justify-center shrink-0 text-2xl', getTypeBg(item.objectType)]">
            <img v-if="item.imageDataUrl" :src="item.imageDataUrl" alt="" class="w-full h-full object-cover" />
            <span v-else>{{ getTypeIcon(item.objectType) }}</span>
          </div>

          <div class="flex-1 min-w-0">
            <p class="text-sm font-bold text-gray-800 truncate">{{ item.objectName }}</p>
            <p class="text-xs text-gray-400 truncate">{{ item.analysisData.summary }}</p>
            <p class="text-[10px] text-gray-300 mt-0.5">{{ formatDate(item.timestamp) }}</p>
          </div>

          <div class="flex flex-col items-end gap-1 shrink-0">
            <span class="text-xs font-bold" :class="item.confidence >= 80 ? 'text-emerald-500' : 'text-primary'">
              {{ item.confidence }}%
            </span>
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-gray-300 transition-transform duration-200" :class="expandedId === item.id ? 'rotate-180' : ''" viewBox="0 0 24 24" fill="currentColor">
              <path fill-rule="evenodd" d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z" clip-rule="evenodd"/>
            </svg>
          </div>
        </div>

        <!-- Expanded detail -->
        <transition name="slide-up">
          <div v-if="expandedId === item.id" class="mt-4 pt-4 border-t border-surface-100 space-y-3">
            <ConfidenceScore :score="item.confidence" size="sm" />

            <div v-if="item.analysisData.details" class="bg-surface-50 rounded-2xl p-3">
              <p class="text-xs text-gray-400 font-semibold mb-1">Detail</p>
              <p class="text-xs text-gray-600 leading-relaxed">{{ item.analysisData.details }}</p>
            </div>

            <div v-if="item.analysisData.risks" class="bg-amber-50 rounded-2xl p-3">
              <p class="text-xs text-amber-600 font-semibold mb-1">⚠️ Perhatian</p>
              <p class="text-xs text-amber-700 leading-relaxed">{{ item.analysisData.risks }}</p>
            </div>

            <div v-if="item.analysisData.tips" class="bg-emerald-50 rounded-2xl p-3">
              <p class="text-xs text-emerald-600 font-semibold mb-1">💡 Tips</p>
              <p class="text-xs text-emerald-700 leading-relaxed">{{ item.analysisData.tips }}</p>
            </div>

            <button
              @click.stop="removeItem(item.id)"
              class="w-full text-xs text-red-400 font-semibold py-2.5 rounded-xl border border-red-100 active:scale-95 transition-transform"
            >
              Hapus Riwayat Ini
            </button>
          </div>
        </transition>
      </div>
    </div>

    <!-- Delete All Confirm Modal -->
    <transition name="fade">
      <div
        v-if="showDeleteConfirm"
        class="fixed inset-0 z-[70] flex items-end justify-center bg-black/50 backdrop-blur-sm"
        @click.self="showDeleteConfirm = false"
      >
        <div class="bg-white rounded-t-3xl w-full max-w-md px-6 pt-6 pb-8 animate-slide-up">
          <!-- Handle bar -->
          <div class="w-10 h-1 rounded-full bg-surface-200 mx-auto mb-5"></div>
          <div class="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-red-400" viewBox="0 0 24 24" fill="currentColor">
              <path fill-rule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 013.878.512.75.75 0 11-.256 1.478l-.209-.035-1.005 13.07a3 3 0 01-2.991 2.77H8.084a3 3 0 01-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 01-.256-1.478A48.567 48.567 0 017.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 013.369 0c1.603.051 2.815 1.387 2.815 2.951zm-6.136-1.452a51.196 51.196 0 013.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 00-6 0v-.113c0-.794.609-1.428 1.364-1.452zm-.355 5.945a.75.75 0 10-1.5.058l.347 9a.75.75 0 101.499-.058l-.346-9zm5.48.058a.75.75 0 10-1.498-.058l-.347 9a.75.75 0 001.5.058l.345-9z" clip-rule="evenodd"/>
            </svg>
          </div>
          <h3 class="text-center text-lg font-bold text-gray-900 mb-1">Hapus Semua Riwayat?</h3>
          <p class="text-center text-sm text-gray-400 mb-6">Tindakan ini tidak bisa dibatalkan.</p>
          <div class="space-y-3">
            <button @click="clearAll(); showDeleteConfirm = false" class="w-full py-3.5 rounded-2xl bg-red-500 text-white font-bold active:scale-95 transition-transform">
              Ya, Hapus Semua
            </button>
            <button @click="showDeleteConfirm = false" class="btn-secondary w-full">Batal</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>
