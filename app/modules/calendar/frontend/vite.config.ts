// SPDX-License-Identifier: AGPL-3.0-only
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  base: './',
  plugins: [vue()],
  // 假壳只供开发服务器使用。
  publicDir: command === 'build' ? false : 'public',
  server: {
    port: 5175,
    strictPort: true,
    // 联调：模块 worker 跑在 8787，页面同源请求 /api 由 vite 转发，省掉 CORS 与写死域名
    proxy: {
      '/api': { target: 'http://127.0.0.1:8787', changeOrigin: false },
      '/feed/': { target: 'http://127.0.0.1:8787', changeOrigin: false },
    },
  },
  build: {
    outDir: '../assets',
    emptyOutDir: true,
  },
}))
