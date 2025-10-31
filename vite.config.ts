import { defineConfig } from 'vite'
import path from 'node:path'
import eslint from 'vite-plugin-eslint2'
import react from '@vitejs/plugin-react-swc'

const isProd = true
// const isProd = process.env.NODE_ENV === 'production'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    eslint({
      // 只在构建时检查，开发时不检查
      lintOnStart: isProd,
      // eslint 可执行文件
      eslintPath: 'eslint',
      // 开发模式显示错误覆盖
      emitError: isProd,
      include: ['src/**/*.{js,jsx,ts,tsx,vue}'],
      exclude: ['node_modules', 'dist', 'public', '**/*.min.js', '**/*.css'],
      // 是否显示警告
      emitWarning: false,
      // 不检查缓存
      cache: false
    })
  ],
  css: {
    preprocessorOptions: {
      scss: {}
    }
  },
  build: {
    // minify: 'esbuild',
    // cssMinify: 'esbuild',
    // cssCodeSplit: true,
    // sourcemap: !isProd,
    rollupOptions: {
      output: {
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: '[ext]/[name]-[hash].[ext]',
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            if (id.includes('react-router')) {
              return 'react-router'
            } else if (id.includes('query')) {
              return 'react-query'
            } else if (id.includes('react')) {
              return 'react'
            } else if (id.includes('echarts')) {
              return 'echarts'
            } else if (id.includes('zustand')) {
              return 'zustand'
            } else if (id.includes('flow')) {
              return 'react-flow'
            } else if (id.includes('ant')) {
              return 'antd'
            } else {
              return 'vendor'
            }
          }
        }
      }
      // 使用 cdn 时配置
      // external: ['vue', 'vue-router', 'pinia', 'echarts']
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@features': path.resolve(__dirname, './src/features')
    }
  },
  server: {
    host: '0.0.0.0',
    strictPort: true,
    hmr: true,
    port: 30000,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': '*',
      'Access-Control-Allow-Headers': '*'
    },
    proxy: {
      // dm
      '^/api/aviation-dm-admin': {
        target: 'https://test-dm.byitgroup.com',
        changeOrigin: true,
        secure: false
      },
      // ddmp
      '^/api': {
        target: 'https://test-ddmp.byitgroup.com',
        changeOrigin: true,
        secure: false
      },
      // ddmp 前端
      '^/fy-ddmp': {
        target: 'https://test-ddmp.byitgroup.com',
        changeOrigin: true,
        secure: false, // 如果目标是 HTTPS
        rewrite: (path) => path.replace(/^\/fy-ddmp/, '') // 重写路径，去除 /proxy-ddmp 前缀
      },
      '^/static': {
        target: 'https://test-ddmp.byitgroup.com',
        changeOrigin: true,
        secure: false // 如果目标是 HTTPS
        // rewrite: (path) => path.replace(/^\/fy-ddmp/, '') // 重写路径，去除 /proxy-ddmp 前缀
      }
    }
  }
})
