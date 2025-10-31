import { createBrowserRouter, Navigate, type RouteObject } from 'react-router-dom'
import { MainLayout } from '@/shared/layouts/MainLayout'
import { AuthLayout } from '@/shared/layouts/AuthLayout'
import { LoginForm, SignupForm, ForgotPasswordForm, ProtectedRoute } from '@/features/auth'
import { DashboardPage } from '@/features/dashboard/components/DashboardPage'
import { NotFoundPage } from '@/shared/components'

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />
  },
  {
    path: '/',
    element: (
      <ProtectedRoute requireAuth={false}>
        <AuthLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'login',
        element: <LoginForm />
      },
      {
        path: 'signup',
        element: <SignupForm />
      },
      {
        path: 'forgot-password',
        element: <ForgotPasswordForm />
      }
    ]
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'dashboard',
        element: <DashboardPage />
      },
      {
        path: 'profile',
        lazy: async () => {
          const module = await import('@/features/userProfile/components/ProfilePage')
          // 假设 ProfilePage 是 export default 导出的
          return { Component: module.ProfilePage }
          // 如果 ProfilePage 是 export const ProfilePage = ... 导出的，则可以返回 { Component: module.ProfilePage }
        }
      },
      {
        path: 'settings',
        lazy: async () => {
          const module = await import('@/features/settings/components/SettingsPage')
          // 假设 ProfilePage 是 export default 导出的
          return { Component: module.SettingsPage }
          // 如果 ProfilePage 是 export const ProfilePage = ... 导出的，则可以返回 { Component: module.ProfilePage }
        }
      },
      {
        // 微前端路由 - DM 应用
        path: 'fy-dm/*',
        element: <div /> // 空元素，实际内容由 qiankun 渲染到 #fuyao_micro 容器中
      },
      {
        // 微前端路由 - DDMP 应用
        path: 'fy-ddmp/*',
        element: <div /> // 空元素，实际内容由 qiankun 渲染到 #fuyao_micro 容器中
      }
    ]
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
]

export const router = createBrowserRouter(routes)
