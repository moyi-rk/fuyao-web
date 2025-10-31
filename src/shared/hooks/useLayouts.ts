import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTheme } from '@/app/providers'
import { useAuthStore } from '@/app/store.ts'
import { useUIStore } from '@/shared/store'

export const useLayouts = () => {
  const { user, token, logout } = useAuthStore()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()

  // UI Store
  const { sidebar, openSidebar, closeSidebar, toggleCollapse, pinSidebar } = useUIStore()


  // Token 检查和登录跳转
  useEffect(() => {
    if (!token) {
      // token 不存在,跳转到登录页
      navigate('/login', { replace: true })
    }
  }, [token, navigate])

  // 响应式处理：小屏幕自动关闭侧边栏
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024 && sidebar.isOpen && !sidebar.isPinned) {
        closeSidebar()
      }
    }

    window.addEventListener('resize', handleResize)
    handleResize() // 初始检查

    return () => window.removeEventListener('resize', handleResize)
  }, [sidebar.isOpen, sidebar.isPinned, closeSidebar])

  // 路由变化时在移动端关闭侧边栏
  useEffect(() => {
    if (window.innerWidth < 1024) {
      closeSidebar()
    }
  }, [location.pathname, closeSidebar])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return {
    sidebar,
    user,
    theme,
    toggleTheme,
    token,
    logout,
    openSidebar,
    closeSidebar,
    toggleCollapse,
    pinSidebar,
    handleLogout,
  }
}
