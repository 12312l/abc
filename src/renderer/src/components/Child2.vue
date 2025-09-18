<script setup>
import { defineProps, defineEmits } from "vue";
import Button from "primevue/button";

const props = defineProps({
  todos: Array
});
const emit = defineEmits(["deleteTodo"]);
</script>

<template>
  <div class="w-full max-w-md mx-auto mt-4">
    <div 
      v-for="(todo, index) in todos" 
      :key="index" 
      class="flex items-center justify-between bg-gray-800 text-white px-4 py-2 rounded mb-2 shadow"
    >
      <span class="truncate">{{ todo }}</span>
      <Button 
        label="Delete" 
        icon="pi pi-trash" 
        severity="danger" 
        text
        class="ml-4 hover:bg-red-700" 
        @click="emit('deleteTodo', index)" 
      />
    </div>
  </div>
</template>
