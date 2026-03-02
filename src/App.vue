<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BottomNav from './components/BottomNav.vue'

const route = useRoute()
const showNav = computed(() => route.meta.showNav)
const transitionName = computed(() => route.meta.transition as string || 'fade')
</script>

<template>
  <div class="app-container">
    <router-view v-slot="{ Component, route: currentRoute }">
      <transition :name="transitionName" mode="out-in">
        <component :is="Component" :key="currentRoute.path" />
      </transition>
    </router-view>

    <transition name="fade">
      <BottomNav v-if="showNav" />
    </transition>
  </div>
</template>

<style scoped>
</style>
