<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'

const todos = ref([])
const newTodo = ref("")

const addTodo = () => {
  if(newTodo.value.trim()){
    todos.value.push(newTodo.value)
    newTodo.value = ""
  }
}

const deleteTodo = (index) => {
  todos.value.splice(index, 1)
}
</script>

<template>
  <div class="flex flex-col items-center min-h-screen bg-gray-900 p-4">
    <!-- Input -->
    <div class="flex w-full max-w-md gap-2 mb-6">
      <InputText v-model="newTodo" placeholder="Add new todo" class="flex-1" @keyup.enter="addTodo"/>
      <Button label="Add" icon="pi pi-plus" severity="success" class="flex-none" @click="addTodo"/>
    </div>

    <!-- List -->
    <div class="w-full max-w-md flex flex-col gap-4">
      <div v-for="(todo, index) in todos" :key="index" class="flex items-center justify-between bg-gray-800 p-4 rounded-lg shadow hover:shadow-lg transition">
        <span class="text-white truncate">{{ todo }}</span>
        <Button 
          icon="pi pi-trash" 
          severity="danger" 
          text 
          class="hover:bg-red-700 rounded-full"
          @click="deleteTodo(index)"
        />
      </div>
    </div>
  </div>
</template>
