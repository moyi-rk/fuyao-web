import React from 'react'
import { Sidebar, Header, MainContent, MobileOverlay } from './components'
import type { NavItem } from './components'
import { useQiankunApp } from '@/shared/hooks/useQiankunApp.ts'
import { useLayouts } from '../hooks/useLayouts'

import styles from './styles/MainLayout.module.scss'

export const MainLayout: React.FC = () => {
  const {
    user,
    theme,
    toggleTheme,
    sidebar,
    openSidebar,
    closeSidebar,
    toggleCollapse,
    pinSidebar,
    handleLogout
  } = useLayouts()
  const { isMicroApp } = useQiankunApp()

  // 导航菜单项
  const navItems: NavItem[] = [
    { path: '/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/profile', icon: '👤', label: 'Profile' },
    { path: '/settings', icon: '⚙️', label: 'Settings' },
    { path: '/fy-dm', icon: '🔧', label: 'DM App' },
    { path: '/fy-ddmp', icon: '📦', label: 'DDMP App' }
  ]

  // 获取当前页面标题
  const getCurrentTitle = () => {
    const currentItem = navItems.find(
      (item) => location.pathname === item.path || location.pathname.startsWith(item.path + '/')
    )
    return currentItem?.label || 'Application'
  }

  return (
    <div className={`${styles.layout} main-app-container`}>
      {/* Overlay for mobile */}
      <MobileOverlay show={sidebar.isOpen && window.innerWidth < 1024} onClick={closeSidebar} />

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebar.isOpen}
        isCollapsed={sidebar.isCollapsed}
        isPinned={sidebar.isPinned}
        user={user}
        navItems={navItems}
        onClose={closeSidebar}
        onToggleCollapse={toggleCollapse}
        onTogglePin={() => pinSidebar(!sidebar.isPinned)}
      />

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          position: 'relative'
        }}
      >
        {/* Header */}
        <Header
          title={getCurrentTitle()}
          user={user}
          theme={theme}
          onOpenSidebar={openSidebar}
          onToggleTheme={toggleTheme}
          onLogout={handleLogout}
        />

        {/* 微前端容器 - 始终存在于 DOM 中，不受路由影响 */}
        <div
          id="fuyao_micro"
          className="w-[100%] h-[100%]"
          style={{
            display: isMicroApp ? 'flex' : 'none'
          }}
        />

        {/* Page Content */}
        <MainContent isMicroApp={isMicroApp} />
      </div>
    </div>
  )
}
