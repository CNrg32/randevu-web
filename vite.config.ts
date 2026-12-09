import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages'te site /randevu-web/ alt yolunda yayınlanır.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/randevu-web/' : '/',
  plugins: [react(), tailwindcss()],
}))
