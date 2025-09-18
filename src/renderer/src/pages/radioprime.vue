<script setup>
import { ref } from 'vue'
import RadioButton from 'primevue/radiobutton'

const payment = ref()
const methods = ['Tiền mặt', 'Chuyển khoản', 'Ví Momo']
</script>

<template>
  <h3>RadioButton</h3>
  <div v-for="method in methods" :key="method" class="flex align-items-center gap-2">
    <RadioButton v-model="payment" :inputId="method" :value="method" />
    <label :for="method">{{ method }}</label>
  </div>

  <p>Phương thức đã chọn: {{ payment }}</p>
</template>
