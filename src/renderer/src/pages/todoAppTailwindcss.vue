<script setup>
import { ref } from 'vue';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';
import Card from 'primevue/card';
import Calendar from 'primevue/calendar';
import { useToast } from 'primevue/usetoast';
import Toast from 'primevue/toast';
import { CaAddLarge } from '@kalimahapps/vue-icons';
import { AkTrashCan } from '@kalimahapps/vue-icons';
import { AkPencil } from '@kalimahapps/vue-icons'; import { AkClock } from '@kalimahapps/vue-icons';

const newTodo = ref('');
const todos = ref([]);
const editingIndex = ref(null);
const showTimePicker = ref(null);   // lưu index todo đang chọn giờ
const selectedTime = ref(null);
const toast = useToast();

const addTodo = () => {
  if (newTodo.value.trim() !== '') {
    todos.value.push({
      text: newTodo.value.trim(),
      deadline: null
    });
    newTodo.value = '';
  }
};

const deleteTodo = (index) => {
  todos.value.splice(index, 1);
};

const startEdit = (index) => {
  if (editingIndex.value !== null) {
    // cập nhật text
    todos.value[editingIndex.value].text = newTodo.value.trim();
    editingIndex.value = null;
  }
  newTodo.value = '';
};

const clearAll = () => {
  todos.value = [];
};

// Khi click vào todo → load vào input
const editTodo = (index) => {
  newTodo.value = todos.value[index].text;
  editingIndex.value = index;
};

// Mở chọn giờ
const setReminder = (index) => {
  showTimePicker.value = index;
};

const confirmTime = () => {
  const index = showTimePicker.value;
  const picked = selectedTime.value ? new Date(selectedTime.value) : null;
  if (index === null || picked === null || Number.isNaN(picked.getTime())) {
    toast.add({ severity: 'error', summary: 'Lỗi', detail: 'Thời gian không hợp lệ', life: 2000 });
    showTimePicker.value = null;
    selectedTime.value = null;
    return;
  }

  const task = todos.value[index];
  if (!task) {
    showTimePicker.value = null;
    selectedTime.value = null;
    return;
  }

  task.deadline = picked;
  const delay = Math.max(0, picked.getTime() - Date.now());

  setTimeout(() => {
    // Nếu task vẫn còn trong danh sách
    const currentIndex = todos.value.findIndex((t) => t === task);
    if (currentIndex !== -1) {
      toast.add({
        severity: 'success',
        summary: 'Reminder',
        detail: `Đến giờ hoàn thành: ${task.text}`,
        life: 4000
      });
      todos.value.splice(currentIndex, 1);
    }
  }, delay);

  showTimePicker.value = null;
  selectedTime.value = null;
};

</script>

<template>
  <div class="flex items-center justify-center min-h-screen p-4 bg-gradient-to-b from-[#65e0cc] to-[#4d88e4]">
    <Card class="w-full max-w-md bg-white rounded-lg shadow-lg">
      <template #title>
        <h2 class="text-xl font-bold text-gray-800">Todo App</h2>
      </template>

      <template #content>
        <!-- Input box -->
        <div class="flex gap-2 pb-3">
          <InputText
            v-model="newTodo"
            placeholder="Add your new todo"
            @keyup.enter="addTodo"
            class="flex-1"
          />
          <button
            @click="addTodo"
            class="flex items-center justify-center w-10 h-10 rounded-[10px] 
           bg-[#9810fa] text-white hover:bg-[#7a0dc8] 
                  transition-colors duration-200"
          >
            <CaAddLarge class="w-5 h-5" />
          </button>
        </div>

<!-- Todo list -->
<div v-if="todos.length" class="flex flex-col gap-3 mb-6">
  <div
    v-for="(todo, index) in todos"
    :key="index"
    class="flex items-center justify-between bg-gray-200 px-3 py-2 rounded-lg"
    @click="editTodo(index)"
  >
    <span class="text-black truncate">
      {{ todo.text }}
      <small v-if="todo.deadline" class="text-xs text-gray-500">
        (⏰ {{ todo.deadline.toLocaleTimeString() }})
      </small>
    </span>

    <div class="flex gap-2">
      <!-- Clock (reminder) -->
      <button
        @click.stop="setReminder(index)"
        class="flex items-center justify-center w-8 h-8 rounded-full 
               bg-blue-500 text-white hover:bg-blue-600 
               transition-colors duration-200"
      >
        <AkClock class="w-4 h-4" />
      </button>

      <!-- Pencil (edit) -->
      <button
        @click.stop="startEdit(index)"
        class="flex items-center justify-center w-8 h-8 rounded-full 
               bg-yellow-500 text-white hover:bg-yellow-600 
               transition-colors duration-200"
      >
        <AkPencil class="w-4 h-4" />
      </button>

      <!-- Trash (delete) -->
      <button
        @click.stop="deleteTodo(index)"
        class="flex items-center justify-center w-8 h-8 rounded-full 
               bg-red-500 text-white hover:bg-red-600 
               transition-colors duration-200"
      >
        <AkTrashCan class="w-4 h-4" />
      </button>
    </div>
  </div>
</div>


        <!-- Footer -->
        <div v-if="todos.length" class="flex justify-between items-center pt-4">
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

    <!-- Chọn giờ -->
    <div v-if="showTimePicker !== null" class="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div class="bg-white p-6 rounded-lg shadow-lg">
        <h3 class="mb-4 font-semibold">Chọn thời gian nhắc</h3>
        <Calendar v-model="selectedTime" showTime hourFormat="24" />
        <div class="mt-4 flex gap-3 justify-end">
          <Button label="Hủy" severity="secondary" @click="showTimePicker = null" />
          <Button label="Xác nhận" severity="success" @click="confirmTime" />
        </div>
      </div>
    </div>
    <Toast/>
  </div>
</template>
