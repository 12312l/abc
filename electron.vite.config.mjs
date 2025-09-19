import { resolve } from 'path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()]
  },
  preload: {
    plugins: [externalizeDepsPlugin()]
  },
  renderer: {
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer/src')
      }
    },
    plugins: [vue(),],
      server: {
    proxy: {
      '/api': {
        target: 'https://api.openweathermap.org/data/2.5',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
          '/icons': {
      target: 'https://openweathermap.org/img/wn',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/icons/, '')
    }
    }
  }
  }
})
