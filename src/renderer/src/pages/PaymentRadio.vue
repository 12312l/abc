<script setup>
import { ref, defineEmits, watch, defineProps } from 'vue'
import RadioButton from 'primevue/radiobutton'

// props nhận từ cha
const modelValue = defineProps({ modelValue: String })
const emit = defineEmits(['update:modelValue'])

const methods = ['Tiền mặt', 'Chuyển khoản', 'Ví Momo']
const payment = ref(modelValue)

// watch để emit giá trị ra cha khi thay đổi
watch(payment, (val) => emit('update:modelValue', val))
</script>

<template>
  <div v-for="method in methods" :key="method" class="flex align-items-center gap-2">
    <RadioButton v-model="payment" :inputId="method" :value="method" />
    <label :for="method">{{ method }}</label>
  </div>
</template>
