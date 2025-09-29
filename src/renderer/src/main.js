import { createApp } from 'vue'
import App from './App.vue'

import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import 'primeicons/primeicons.css'
import './assets/main.css'
import ToastService from 'primevue/toastservice'

import router from './router'   // <-- nhớ import router

const app = createApp(App)

app.use(PrimeVue, {
  theme: {
    preset: Aura
  }
})
app.use(ToastService)


app.use(router)       // <-- gắn router trước
app.mount('#app')     // <-- rồi mới mount

