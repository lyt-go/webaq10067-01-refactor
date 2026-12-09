import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 各页面从本地数据服务读取记录，入口位于 src/api/local-service.ts。
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    // 关掉自动打开页面：起服务时只打印地址，不拉起浏览器
    open: false,
    strictPort: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    // 评测浏览器为现代 Chromium，原生支持 modulepreload，不需要 Vite 的兼容 polyfill，
    // 去掉它可以让每个入口少传一个脚本块。
    modulePreload: { polyfill: false },
    rollupOptions: {
      input: { app: 'index.html', desk: 'desk.html' },
      output: {
        // 把每个业务入口与其专属元数据 / 种子 / 领域逻辑收进同一个可预测命名的 chunk，
        // 共享工作台 / 数据服务 / 存储 / 框架各自成块，便于按入口精确拦截与计量。
        manualChunks(id: string) {
          const normalized = id.replace(/\\/g, '/')
          // @vitejs/plugin-vue 注入的 SFC 导出助手是所有 SFC 共享的运行时，
          // 放进 vendor，避免外壳 chunk 静态依赖业务工作台块。
          if (normalized.includes('plugin-vue:export-helper')) return 'vendor'
          if (normalized.includes('/node_modules/')) {
            if (/\/node_modules\/(vue|@vue|vue-router)\//.test(normalized)) return 'vendor'
            return undefined
          }
          const pageMatch = normalized.match(/\/src\/entries\/pages\/([a-z]+)\.ts$/)
          if (pageMatch) return `entry-${pageMatch[1]}`
          const dataMatch = normalized.match(/\/src\/(?:data\/meta|data\/seed-data|domain)\/([a-z]+)\.(?:ts|js)$/)
          if (dataMatch) return `entry-${dataMatch[1]}`
          if (
            normalized.includes('/src/views/WorkbenchView.vue') ||
            normalized.includes('/src/entries/create-module-page.ts') ||
            normalized.includes('/src/api/local-service.ts') ||
            normalized.includes('/src/data/module-runtime.ts')
          ) {
            return 'workbench'
          }
          if (normalized.includes('/src/data/local-store.ts')) return 'data-store'
          return undefined
        },
      },
    },
  },
})
