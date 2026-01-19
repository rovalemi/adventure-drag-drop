<script setup>
import { RouterView } from 'vue-router';
import NavBar from './components/NavBar.vue';
</script>

<template>
  <div id="app" class="flex flex-col min-h-screen">
    <NavBar />

    <main class="flex-1 bg-gradient-to-b from-slate-800 via-blue-950 to-slate-800 flex items-center justify-center">
      <RouterView />
    </main>

    <footer class="bg-gray-800 h-16 flex items-center justify-center">
      <span class="text-gray-300">&copy; 2026 | Alizon Rosales - 2 DAW</span>
    </footer>
  </div>
</template>

<style scoped>
html,
body,
#app {
  height: 100%;
  margin: 0;
}
</style>
