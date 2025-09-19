<template>
  <div class="h-screen w-screen flex flex-col bg-gradient-to-br from-blue-50 to-blue-100">
    <!-- Navbar dạng switch -->
    <nav class=" bg-blue-600 text-white px-6 py-3 flex gap-2 shadow-md rounded-b-xl w-full mx-auto mt-2">
      <RouterLink
        to="/todo"
        class="px-4 py-2 rounded-lg transition font-medium"
        :class="$route.path === '/todo' 
          ? 'bg-white text-blue-600 shadow' 
          : 'hover:bg-blue-500'"
      >
        Todo App
      </RouterLink>

      <RouterLink
        to="/weather"
        class="px-4 py-2 rounded-lg transition font-medium"
        :class="$route.path === '/weather' 
          ? 'bg-white text-blue-600 shadow' 
          : 'hover:bg-blue-500'"
      >
        Weather App
      </RouterLink>
    </nav>

    <!-- Nội dung chính -->
    <main class="flex-1 p-8 overflow-auto">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useRoute } from 'vue-router'

const $route = useRoute()
</script>

<style>
html, body, #app {
  height: 100%;
  margin: 0;
}
</style>
