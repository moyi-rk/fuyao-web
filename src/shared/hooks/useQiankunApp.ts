import { useEffect, useMemo, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { addGlobalUncaughtErrorHandler, registerMicroApps, start } from 'qiankun'
import fuyaoApps from '@/shared/micros/set-micro-app.ts'

export const useQiankunApp = () => {
  const location = useLocation()
  // 标记 qiankun 是否已初始化
  const isQiankunInitialized = useRef(false)

  // 检查是否为微前端子应用路由
  const isMicroApp = useMemo(() => {
    return location.pathname.startsWith('/fy-')
  }, [location.pathname])

  // 初始化 qiankun 微前端
  useEffect(() => {
    // 只初始化一次
    if (isQiankunInitialized.current) return

    // 使用 setTimeout 确保容器已经完全渲染到 DOM
    const timer = setTimeout(() => {
      const container = document.getElementById('fuyao_micro')
      if (!container) {
        console.error('微前端容器 #fuyao_micro 未找到！')
        return
      }

      console.log('初始化 qiankun 微前端...', { container })

      // 添加全局错误处理
      addGlobalUncaughtErrorHandler((event: Event | string) => {
        console.error('[qiankun] 子应用加载错误:', event)

        // 检查是否是 Chrome 扩展引起的错误
        const errorStr = typeof event === 'string' ? event : (event as ErrorEvent)?.message || ''
        if (errorStr.includes('chrome-extension')) {
          console.warn('[qiankun] 检测到 Chrome 扩展干扰，这可能不影响应用运行')
          return
        }

        if (errorStr.includes('died in status')) {
          console.error('[qiankun] 子应用启动失败，可能原因：')
          console.error('1. 子应用服务未启动')
          console.error('2. 子应用入口文件未找到')
          console.error('3. 子应用未正确导出生命周期函数')
        }
      })

      registerMicroApps(fuyaoApps, {
        beforeLoad: async (app) => {
          console.log('[qiankun] beforeLoad subapp:', app.name)
          console.log('[qiankun] app entry:', app.entry)

          // 确保 window.proxy 存在并初始化必要的属性
          if (!(window as Window & { proxy?: unknown }).proxy) {
            ;(window as Window & { proxy?: Record<string, unknown> }).proxy = {}
          }

          return Promise.resolve()
        },
        beforeMount: [
          async (app) => {
            console.log('[qiankun] lifecycle beforeMount:', app.name)
            return Promise.resolve()
          }
        ],
        afterMount: [
          async (app) => {
            console.log('[qiankun] lifecycle afterMount:', app.name)
            return Promise.resolve()
          }
        ],
        afterUnmount: [
          async (app) => {
            console.log('[qiankun] lifecycle afterUnmount:', app.name)

            // 清理子应用的全局变量和状态
            const container = document.getElementById('fuyao_micro')
            if (container) {
              // 完全清空容器内容，确保下次挂载时是干净的
              container.innerHTML = ''
            }

            return Promise.resolve()
          }
        ]
      })

      start({
        prefetch: false, // 禁用预加载
        sandbox: {
          strictStyleIsolation: false,
          experimentalStyleIsolation: false
        },
        singular: true // 单例模式
      })
      isQiankunInitialized.current = true
      console.log(
        '[qiankun] 微前端初始化完成，已注册应用：',
        fuyaoApps.map((app) => ({ name: app.name, entry: app.entry }))
      )
    }, 0)

    return () => clearTimeout(timer)
  }, [])

  return {
    isMicroApp
  }
}
