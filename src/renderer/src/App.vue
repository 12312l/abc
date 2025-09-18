<template>
    <div class="min-h-screen bg-gray-50">
      <!-- Navbar -->
      <nav class="bg-blue-600 text-white px-6 py-4 flex gap-6">
        <RouterLink to="/todo" class="hover:underline">Todo App</RouterLink>
        <RouterLink to="/weather" class="hover:underline">Weather App</RouterLink>
      </nav>
  
      <!-- Page content -->
      <main class="p-6">
        <RouterView />
      </main>
    </div>
  </template>
  
  <script setup>
  import { RouterLink, RouterView } from 'vue-router'
  </script>
  