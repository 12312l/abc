<template>
  <div class="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition-all duration-300">
    <h2 class="text-2xl font-bold mb-2">{{ weather.name }}, {{ weather.sys.country }}</h2>
    <img
      :src="'http://openweathermap.org/img/wn/' + weather.weather[0].icon + '@2x.png'"
      alt="weather icon"
      class="mx-auto mb-2"
    />
    <p class="text-4xl font-bold mb-2">{{ Math.round(weather.main.temp) }}°C</p>
    <p class="capitalize text-lg text-gray-600 mb-4">{{ weather.weather[0].description }}</p>

    <div class="flex justify-around text-gray-700 mt-4">
      <div>
        <p class="font-semibold">Humidity</p>
        <p>{{ weather.main.humidity }}%</p>
      </div>
      <div>
        <p class="font-semibold">Wind</p>
        <p>{{ weather.wind.speed }} m/s</p>
      </div>
      <div>
        <p class="font-semibold">Feels Like</p>
        <p>{{ Math.round(weather.main.feels_like) }}°C</p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  weather: {
    type: Object,
    required: true
  }
})
</script>
