<script setup>
import { defineProps } from "vue";
import { onMounted, onUpdated, onUnmounted } from "vue";
const props = defineProps({
    message: String,
    count: Number
});

onMounted(() => {
    console.log("Child1 mounted");
});
onUpdated(() => {
    console.log("Child1 updated");
});
onUnmounted(() => {
    console.log("Child1 unmounted");
});
</script>


<template>
    <h1>{{ message }}</h1>
    <p>Count: {{ count }}</p>
</template>