<script setup>
import { ref } from 'vue';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';
import Card from 'primevue/card';

const newTodo = ref('');
const todos = ref([]);

const addTodo = () => {
  if (newTodo.value.trim() !== '') {
    todos.value.push(newTodo.value.trim());
    newTodo.value = '';
  }
};

const deleteTodo = (index) => {
  todos.value.splice(index, 1);
};

const clearAll = () => {
  todos.value = [];
};
</script>

<template>
  <div class="flex items-center justify-center min-h-screen  p-px">
    <Card class="w-full max-w-md bg-white rounded-lg shadow-lg">
      <template #title>
        <h2 class="text-xl font-bold text-gray-800">Todo App</h2>
      </template>

      <template #content>
        <!-- Input box -->
      <div class="flex gap-2 mb-4">
          <InputText
            v-model="newTodo"
            placeholder="Add your new todo"
            @keyup.enter="addTodo"
            class="flex-1"
          />
          <Button
            label="Add"
            icon="pi pi-plus"
            severity="success"
            class="flex-none"
            @click="addTodo"
          />
        </div>

        <!-- Todo list -->
        <div v-if="todos.length" class="flex flex-col gap-4 mb-2 m-3">
          <div
            v-for="(todo, index) in todos"
            :key="index"
            class="flex items-center justify-between bg-gray-200 p-1 rounded-lg"
          >
            <span class="text-black truncate">{{ todo }}</span>
            <Button
              icon="pi pi-trash"
              severity="danger"
              rounded
              class="delete-btn"
              @click="deleteTodo(index)"
            />
          </div>
        </div>

        <!-- Footer -->
        <div v-if="todos.length" class="flex justify-between mt-8 items-center">
          <p class="text-gray-600 font-medium">
            You have {{ todos.length }} pending tasks
          </p>
          <Button
            label="Clear All"
            severity="warning"
            class="clear-btn"
            @click="clearAll"
          />
        </div>
      </template>
    </Card>
  </div>
</template>

<style scoped>
/* Nút delete khi hover */
.delete-btn:hover {
  background-color: #ef4444 !important; /* đỏ tươi */
  color: white !important;
}

/* Nút clear all khi hover */
.clear-btn:hover {
  background-color: #f97316 !important; /* cam đậm */
  color: white !important;
}
</style>
