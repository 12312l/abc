import { createRouter, createWebHashHistory } from 'vue-router'
import TodoApp from '../pages/todoAppTailwindcss.vue'
import WeatherApp from '../pages/WeatherAppAdvance.vue'

const routes = [
  { path: '/', redirect: '/todo' },
  { path: '/todo', component: TodoApp },
  { path: '/weather', component: WeatherApp },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
