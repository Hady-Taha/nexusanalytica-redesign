import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths: the same build runs at a domain root or in a
  // sub-folder such as a GitHub Pages project site.
  base: './',
  plugins: [vue(), tailwindcss()],
})
