<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const leftItems = [
  {
    name: 'Beranda',
    route: 'home',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z"/><path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z"/></svg>`
  },
  {
    name: 'Tentang',
    route: 'about',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 01.67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 11-.671-1.34l.041-.022zM12 9a.75.75 0 100-1.5.75.75 0 000 1.5z" clip-rule="evenodd"/></svg>`
  },
]

const rightItems = [
  {
    name: 'Riwayat',
    route: 'history',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clip-rule="evenodd"/></svg>`
  },
  {
    name: 'Pengaturan',
    route: 'settings',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.855 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 00-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 00-2.282.819l-.922 1.597a1.875 1.875 0 00.432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 000 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 00-.432 2.385l.922 1.597a1.875 1.875 0 002.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 002.28-.819l.923-1.597a1.875 1.875 0 00-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 000-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 00-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 00-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 00-1.85-1.567h-1.843zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" clip-rule="evenodd"/></svg>`
  },
]
</script>

<template>
  <nav class="bottom-nav">
    <div
      class="glass border-t border-surface-200/80 px-3 py-2"
      style="padding-bottom: calc(0.5rem + env(safe-area-inset-bottom, 0px))"
    >
      <div class="flex items-end justify-between">

        <!-- Left: Beranda + Tentang -->
        <div class="flex items-end justify-around flex-1">
          <button
            v-for="item in leftItems"
            :key="item.route"
            @click="router.push({ name: item.route })"
            class="flex flex-col items-center gap-1 px-2 py-1.5 rounded-2xl transition-all duration-200 active:scale-90 min-w-[56px]"
            :class="route.name === item.route ? 'text-primary' : 'text-gray-400'"
          >
            <div class="relative">
              <span
                class="w-6 h-6 block transition-all duration-200"
                :class="route.name === item.route ? 'scale-110' : 'scale-100'"
                v-html="item.icon"
              ></span>
              <span
                v-if="route.name === item.route"
                class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
              ></span>
            </div>
            <span class="text-[10px] font-semibold">{{ item.name }}</span>
          </button>
        </div>

        <!-- Center: Camera FAB -->
        <div class="flex flex-col items-center -mt-7 px-2">
          <button
            @click="router.push({ name: 'camera' })"
            :class="[
              'w-16 h-16 rounded-full flex items-center justify-center shadow-primary-lg transition-all duration-300',
              route.name === 'camera' ? 'bg-primary scale-105' : 'bg-primary hover:scale-105 active:scale-95'
            ]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 9a3.75 3.75 0 100 7.5A3.75 3.75 0 0012 9z"/>
              <path fill-rule="evenodd" d="M9.344 3.071a49.52 49.52 0 015.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 01-3 3h-15a3 3 0 01-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 001.11-.71l.822-1.315a2.942 2.942 0 012.332-1.39zM6.75 12.75a5.25 5.25 0 1110.5 0 5.25 5.25 0 01-10.5 0zm12-1.5a.75.75 0 100 1.5.75.75 0 000-1.5z" clip-rule="evenodd"/>
            </svg>
          </button>
          <span
            class="text-[10px] font-semibold mt-1"
            :class="route.name === 'camera' ? 'text-primary' : 'text-gray-400'"
          >
            Kamera
          </span>
        </div>

        <!-- Right: Riwayat + Pengaturan -->
        <div class="flex items-end justify-around flex-1">
          <button
            v-for="item in rightItems"
            :key="item.route"
            @click="router.push({ name: item.route })"
            class="flex flex-col items-center gap-1 px-2 py-1.5 rounded-2xl transition-all duration-200 active:scale-90 min-w-[56px]"
            :class="route.name === item.route ? 'text-primary' : 'text-gray-400'"
          >
            <div class="relative">
              <span
                class="w-6 h-6 block transition-all duration-200"
                :class="route.name === item.route ? 'scale-110' : 'scale-100'"
                v-html="item.icon"
              ></span>
              <span
                v-if="route.name === item.route"
                class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
              ></span>
            </div>
            <span class="text-[10px] font-semibold">{{ item.name }}</span>
          </button>
        </div>

      </div>
    </div>
  </nav>
</template>
