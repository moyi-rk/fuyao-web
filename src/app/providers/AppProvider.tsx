import React, { type ReactNode } from 'react'
import { ErrorBoundary } from '@/shared/layouts/ErrorBoundary'
import { QueryProvider } from './QueryProvider'
import { ThemeProvider } from './ThemeProvider'
import { LoadingProvider } from './LoadingProvider'

interface AppProvidersProps {
  children: ReactNode
}

/**
 * AppProviders - 应用程序的根Provider组合器
 *
 * Provider层级结构（从外到内）:
 * 1. ErrorBoundary - 捕获所有错误
 * 2. QueryProvider - React Query数据管理
 * 3. ThemeProvider - 主题管理
 * 4. LoadingProvider - 全局加载状态
 */
export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return (
    <ErrorBoundary>
      <QueryProvider>
        <ThemeProvider defaultTheme="system" storageKey="app-theme">
          <LoadingProvider>{children}</LoadingProvider>
        </ThemeProvider>
      </QueryProvider>
    </ErrorBoundary>
  )
}
