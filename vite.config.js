import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import './App.css'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})
