import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Repository name: saranya-portfolio  ->  https://SaranyaM10.github.io/saranya-portfolio/
export default defineConfig({
  base: '/saranya-portfolio/',
  plugins: [react()],
})
