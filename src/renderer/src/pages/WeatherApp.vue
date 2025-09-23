<template>
  <div class="min-h-screen bg-gradient-to-b from-blue-100 to-blue-50 flex flex-col items-center p-6">
    <h1 class="text-3xl font-bold mb-6 text-blue-800 p-4">Weather App</h1>

    <!-- Search Box -->
    <div class="flex mb-10 w-full max-w-md p-4">
      <input
        v-model="city"
        @keyup.enter="getWeather"
        placeholder="Enter city name"
        class="flex-1 p-3 rounded-l-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
      />
      <button
        @click="getWeather"
        :disabled="loading"
        class="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-4 rounded-r-lg font-semibold transition"
      >
        Search
      </button>
    </div>

    <!-- Loading -->
    <Loader v-if="loading" />

    <!-- Error -->
    <div v-else-if="error" class="text-red-600 font-semibold mb-4 bg-red-100 p-4 rounded-lg">
      {{ error }}
    </div>

    <!-- Weather Card -->
    <div v-else-if="weather" class="w-full max-w-sm">
      <WeatherCard :weather="weather" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import WeatherCard from '../components/WeatherCard.vue'
import Loader from '../components/Loader.vue'

// 🔑 Lấy API key từ biến môi trường
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
// 🚀 Dùng proxy /api (đã cấu hình trong electron-vite.config.js)
const BASE_URL = '/api/weather'

const city = ref('')
const weather = ref(null)
const loading = ref(false)
const error = ref('')

// Fetch weather by city name
const getWeather = async () => {
  if (!city.value.trim()) {
    error.value = 'Please enter a city name'
    weather.value = null
    return
  }

  loading.value = true
  error.value = ''
  try {
    const res = await axios.get(
      `${BASE_URL}?q=${encodeURIComponent(city.value)}&appid=${API_KEY}&units=metric`
    )
    
    weather.value = res.data
  } catch (err) {
    weather.value = null
    error.value =
      err.response?.status === 404 ? 'City not found!' : 'An error occurred. Please try again.'
  } finally {
    loading.value = false
  }
}

// Fetch weather by coordinates
const getWeatherByCoords = async (lat, lon) => {
  loading.value = true
  error.value = ''
  try {
    const res = await axios.get(
      `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    )
    weather.value = res.data
    city.value = res.data.name
  } catch (err) {
    weather.value = null
    error.value = 'Unable to fetch weather for your location.'
  } finally {
    loading.value = false
  }
}

// Default location on mount
onMounted(() => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        getWeatherByCoords(latitude, longitude)
      },
      () => {
        city.value = 'London'
        getWeather()
      }
    )
  } else {
    city.value = 'London'
    getWeather()
  }
})
</script>
