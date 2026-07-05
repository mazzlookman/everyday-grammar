<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppHeader from './components/layout/AppHeader.vue'
import AppNav from './components/layout/AppNav.vue'
</script>

<template>
  <AppHeader />
  <main>
    <RouterView />
  </main>
  <AppNav />
</template>
