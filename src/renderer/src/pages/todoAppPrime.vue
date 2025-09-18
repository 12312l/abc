<script setup>
import { ref } from 'vue'

const newTodo = ref("")
const todos = ref([])

const addTodo = () => {
  if (newTodo.value.trim() !== "") {
    todos.value.push(newTodo.value.trim())
    newTodo.value = ""
  }
}

const deleteTodo = (index) => {
  todos.value.splice(index, 1)
}

const clearAll = () => {
  todos.value = []
}
</script>

<template>
  <div class="w-[400px] mx-auto mt-12">
    <!-- Title -->
    <h2 class="text-2xl font-bold text-gray-800 text-center mb-6">Todo App</h2>

    <!-- Input -->
    <div class="flex gap-3 mb-6">
      <input
        v-model="newTodo"
        @keyup.enter="addTodo"
        type="text"
        placeholder="Add your new todo"
        class="flex-1 px-4 py-2 border border-gray-300 rounded-lg 
               focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        @click="addTodo"
        class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 
               rounded-lg font-medium"
      >
        Add
      </button>
    </div>

    <!-- Todo List -->
    <div v-if="todos.length" class="flex flex-col gap-3">
      <div
        v-for="(todo, index) in todos"
        :key="index"
        class="flex items-center justify-between 
               bg-gray-100 px-4 py-3 rounded-lg border border-gray-200"
      >
        <span class="text-gray-700 text-base">{{ todo }}</span>
        <button
          @click="deleteTodo(index)"
          class="p-2 bg-red-500 hover:bg-red-600 text-white rounded-full"
        >
          🗑
        </button>
      </div>
    </div>

    <!-- Footer -->
    <div v-if="todos.length" class="flex justify-between items-center mt-6">
      <p class="text-gray-600 text-sm">
        You have <span class="font-semibold">{{ todos.length }}</span> pending tasks
      </p>
      <button
        @click="clearAll"
        class="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 
               rounded-lg font-medium"
      >
        Clear All
      </button>
    </div>
  </div>
</template>
