<template>
  <div class="w-[400px] mx-auto">
    <div class="bg-white rounded-xl shadow-md p-6 flex flex-col gap-6">
      <!-- Header -->
      <h2 class="text-2xl font-bold text-gray-800 text-center">Todo App</h2>

      <!-- Input -->
      <div class="flex gap-3">
        <input
          v-model="newTodo"
          @keyup.enter="addTodo"
          type="text"
          placeholder="Add your new todo"
          class="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          @click="addTodo"
          class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Add
        </button>
      </div>

      <!-- Todo List -->
      <div v-if="todos.length" class="flex flex-col gap-3 max-h-56 overflow-auto">
        <div
          v-for="(todo, index) in todos"
          :key="index"
          class="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-lg"
        >
          <span>{{ todo }}</span>
          <button
            @click="deleteTodo(index)"
            class="p-2 bg-red-500 hover:bg-red-600 text-white rounded-full"
          >
            🗑
          </button>
        </div>
      </div>

      <!-- Footer -->
      <div v-if="todos.length" class="flex justify-between items-center">
        <p>You have <span class="font-semibold">{{ todos.length }}</span> pending tasks</p>
        <button
          @click="clearAll"
          class="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
        >
          Clear All
        </button>
      </div>
    </div>
  </div>
</template>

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
const deleteTodo = (index) => todos.value.splice(index, 1)
const clearAll = () => (todos.value = [])
</script>

