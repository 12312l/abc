<template>
    <div class="min-h-screen bg-gradient-to-b from-blue-100 to-blue-50 flex flex-col items-center p-6">
      <h1 class="text-3xl font-bold mb-6 text-blue-800 p-4">Weather App</h1>
  
      <!-- Search Box với autocomplete -->
      <div class="relative mb-10 w-full max-w-md flex">
        <input
          v-model="city"
          @input="fetchCitySuggestions"
          @keyup.enter="selectCity({ name: city })" 
          placeholder="Enter city name"
          class="flex-1 p-3 rounded-l-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
        />
        <!-- <button
          type="button" 
          :disabled="loading"
          class="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-4 rounded-r-lg font-semibold transition"
          @click="selectCity({ name: city })"
        >
          Search
        </button> -->
        <button
  type="button" 
  :disabled="loading"
  @click="selectCity({ name: city })"
  class="flex items-center justify-center bg-blue-500 hover:bg-blue-600 
         disabled:bg-blue-300 text-white px-4 rounded-r-lg 
         transition-colors duration-200"
>
  <BsSearch class="w-5 h-5" />
</button>
  
        <!-- Dropdown gợi ý -->
        <ul v-if="suggestions.length" class="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-300 rounded z-10 max-h-60 overflow-y-auto">
          <li
            v-for="(s, index) in suggestions"
            :key="index"
            @click="selectCity(s)"
            class="p-2 hover:bg-blue-100 cursor-pointer text-black"
          >
            {{ s.name }}, {{ s.country }}
          </li>
        </ul>
      </div>
  
      <!-- Loading -->
      <Loader v-if="loading" />
  
      <!-- Error -->
      <div v-else-if="error" class="text-red-600 font-semibold mb-4 bg-red-100 p-4 rounded-lg">
        {{ error }}
      </div>
  
      <!-- Weather Card -->
      <div v-else-if="weather" class="w-full max-w-sm ">
        <WeatherCard :weather="weather" />
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import axios from 'axios'
  import WeatherCard from '../components/WeatherCard.vue'
  import Loader from '../components/Loader.vue'
  import { BsSearch } from '@kalimahapps/vue-icons';
  
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
  const BASE_WEATHER_URL = '/api/weather'
  const BASE_GEOCODE_URL = '/api/geo' // proxy qua Electron 
  
  const city = ref('')
  const weather = ref(null)
  const loading = ref(false)
  const error = ref('')
  const suggestions = ref([])
  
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
        `${BASE_WEATHER_URL}?q=${encodeURIComponent(city.value)}&appid=${API_KEY}&units=metric`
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
        `${BASE_WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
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
  
  // Fetch city suggestions
  const fetchCitySuggestions = async () => {
    if (!city.value.trim()) {
      suggestions.value = []
      return
    }
  
    try {
      const res = await axios.get(
        `${BASE_GEOCODE_URL}?q=${encodeURIComponent(city.value)}&limit=5&appid=${API_KEY}`
      )
      suggestions.value = res.data
    } catch (err) {
      suggestions.value = []
    }
  }
  
  // Khi chọn thành phố từ gợi ý
  const selectCity = (s) => {
    if (s?.lat != null && s?.lon != null) {
      // Dùng toạ độ để chắc chắn không 404
      city.value = [s.name, s.state, s.country].filter(Boolean).join(', ')
      suggestions.value = []
      getWeatherByCoords(s.lat, s.lon)
      return
    }
    // Fallback: dùng tên nếu người dùng nhấn Enter với text tự do
    const parts = [s?.name].filter(Boolean)
    city.value = parts.join(',')
    suggestions.value = []
    getWeather()
    // city.value = []
  }
  
  // Default location on mount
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
  </script>
  