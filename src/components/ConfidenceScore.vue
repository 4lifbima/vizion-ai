<script setup lang="ts">
interface Props {
  score: number
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  showLabel: true
})

function getColor(score: number) {
  if (score >= 80) return { text: 'text-emerald-600', bg: 'bg-emerald-50', bar: '#10b981', label: 'Sangat Yakin' }
  if (score >= 60) return { text: 'text-primary', bg: 'bg-primary-50', bar: '#7733ff', label: 'Yakin' }
  if (score >= 40) return { text: 'text-amber-600', bg: 'bg-amber-50', bar: '#f59e0b', label: 'Cukup Yakin' }
  return { text: 'text-red-500', bg: 'bg-red-50', bar: '#ef4444', label: 'Kurang Yakin' }
}

const color = getColor(props.score)
const circumference = 2 * Math.PI * 18
const dashOffset = circumference * (1 - props.score / 100)
</script>

<template>
  <div class="flex items-center gap-3">
    <!-- Circular Progress -->
    <div class="relative" :class="size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-16 h-16' : 'w-12 h-12'">
      <svg viewBox="0 0 44 44" class="w-full h-full -rotate-90">
        <!-- Track -->
        <circle cx="22" cy="22" r="18" fill="none" stroke="#e8e8f0" stroke-width="3.5"/>
        <!-- Progress -->
        <circle
          cx="22" cy="22" r="18"
          fill="none"
          :stroke="color.bar"
          stroke-width="3.5"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="dashOffset"
          style="transition: stroke-dashoffset 1s ease"
        />
      </svg>
      <!-- Score text -->
      <div class="absolute inset-0 flex items-center justify-center">
        <span :class="['font-bold', color.text, size === 'sm' ? 'text-[9px]' : size === 'lg' ? 'text-sm' : 'text-[11px]']">
          {{ score }}%
        </span>
      </div>
    </div>

    <!-- Label -->
    <div v-if="showLabel" class="flex flex-col">
      <span class="text-[11px] text-gray-400 font-medium">Tingkat Keyakinan AI</span>
      <span :class="['text-sm font-semibold', color.text]">{{ color.label }}</span>
    </div>
  </div>
</template>
