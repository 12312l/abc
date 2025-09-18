<script setup>
import { ref } from 'vue'
import Password from 'primevue/password'
import Button from 'primevue/button'

const password = ref('')
const submit = () => {
  alert('Password: ' + password.value)
}
</script>

<template>
  <div style="max-width: 420px; margin: 2rem;">
    <h3>Đăng nhập (PrimeVue Password)</h3>

    <!-- Password component: có toggleMask để hiện/ẩn, feedback để show strength -->
    <Password
      v-model="password"
      toggleMask
      feedback
      promptLabel="Nhập mật khẩu"
      weakLabel="Yếu"
      mediumLabel="Trung bình"
      strongLabel="Mạnh"
      placeholder="Nhập mật khẩu của bạn"
      style="width:100%"
    />

    <div style="margin-top: 1rem;">
      <Button label="Submit" @click="submit" />
    </div>
  </div>
</template>
