<script setup>
import { ref } from 'vue'
import Checkbox from 'primevue/checkbox'

const selectedCities = ref([])
const cities = ['Hà Nội', 'Hồ Chí Minh', 'Đà Nẵng']
</script>

<template>
  <h3>Checkbox</h3>
  <div v-for="city in cities" :key="city" class="flex align-items-center gap-2">
    <Checkbox v-model="selectedCities" :inputId="city" :value="city" />
    <label :for="city">{{ city }}</label>
  </div>

  <p>Đã chọn: {{ selectedCities }}</p>
</template>
