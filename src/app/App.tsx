import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { AppProviders } from '@/app/providers'
import { ErrorBoundary } from '@/shared/layouts/ErrorBoundary'
import { router } from './routes'

const App: React.FC = () => {
  // 检查是否为微前端子应用路由
  return (
    <ErrorBoundary>
      <AppProviders>
        <RouterProvider router={router} />
      </AppProviders>
    </ErrorBoundary>
  )
}

export default App
