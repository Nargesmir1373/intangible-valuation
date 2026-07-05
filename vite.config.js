import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite' // 🟢 Tailwind

export default defineConfig({
  plugins: [
    vue(), // 🔵 Vue
    vueDevTools(), // 🔵 Vue DevTools
    tailwindcss(), // 🟢 Tailwind
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
