import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 部署時 base path 需要設定為 repo 名稱
// https://vite.dev/guide/static-deploy.html#github-pages
export default defineConfig({
  plugins: [react()],
  base: '/FDE-GOMAJI-example/',
})
