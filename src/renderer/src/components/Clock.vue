<script setup>
import { onMounted, onUnmounted, onUpdated } from 'vue';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';

import { ref } from 'vue';
import Child2 from './Child2.vue';

const todos = ref([])
const newTodo = ref("")

const addTodo = () => {
    if(newTodo.value.trim()){
        todos.value.push(newTodo.value)
        newTodo.value=""
    }
}

const deleteTodo = (index) => {
    todos.value.splice(index, 1)
}

</script>

<template>
    <div>
        <div>
            <InputText v-model="newTodo" placeholder="Add new todo" @keyup.enter="addTodo"/>
            <Button label="Add" icon="pi pi-plus" @click="addTodo" />
        </div>
        <Child2 :todos="todos" @deleteTodo="deleteTodo"/>
    </div>
</template>