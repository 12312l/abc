<template>
    <h1>Child Component</h1>
    <p>Count: {{ count }}</p>
</template>

<script setup>
import { onMounted, onUpdated, onUnmounted } from "vue";
import { defineProps } from "vue";
const props = defineProps({
  count: Number
});
onMounted(() => {
  console.log("Child mounted");
});
onUpdated(() => {
  console.log("Child updated");
});
onUnmounted(() => {
  console.log("Child unmounted");
});
</script>