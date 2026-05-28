import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages: https://sebitna.github.io/WeeklyWeather/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'production' ? '/WeeklyWeather/' : '/',
}))
