<script setup>
defineProps({
  weather: {
    type: Object,
    required: true
  }
})
</script>


<template>
  <div
    class="relative bg-gradient-to-br from-blue-500 via-blue-400 to-blue-300 text-white rounded-2xl shadow-xl p-6 overflow-hidden transform hover:scale-[1.02] transition-all duration-300 "
    style="
    margin-top: 20px;
    "
  >
    <!-- Background Circle Decoration -->
    <div class="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
    <div class="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>

    <!-- Location -->
    <h2 class="text-2xl font-bold mb-2 drop-shadow">
      {{ weather.name }}, {{ weather.sys.country }}
    </h2>

  <!-- Weather Icon -->
  <img
    :src="`/icons/${weather.weather[0].icon}@4x.png`"
    alt="weather icon"
    class="mx-auto my-2 w-28 h-28 drop-shadow-lg"
  />


    <!-- Temperature -->
    <p class="text-5xl font-extrabold mb-1">{{ Math.round(weather.main.temp) }}°C</p>
    <p class="capitalize text-lg opacity-90 mb-6">{{ weather.weather[0].description }}</p>

    <!-- Extra Info -->
    <div class="grid grid-cols-3 gap-4 text-sm">
      <div class="bg-white/20 rounded-xl p-3">
        <p class="font-semibold">Humidity</p>
        <p class="text-lg">{{ weather.main.humidity }}%</p>
      </div>
      <div class="bg-white/20 rounded-xl p-3">
        <p class="font-semibold">Wind</p>
        <p class="text-lg">{{ weather.wind.speed }} m/s</p>
      </div>
      <div class="bg-white/20 rounded-xl p-3">
        <p class="font-semibold">Feels Like</p>
        <p class="text-lg">{{ Math.round(weather.main.feels_like) }}°C</p>
      </div>
    </div>
  </div>
</template>
