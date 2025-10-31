import { useUIStore } from '@/shared/store'

/**
 * 侧边栏 Hook（性能优化版）
 */
export const useSidebar = () => {
  // 只订阅需要的状态
  const isOpen = useUIStore((state) => state.sidebar.isOpen)
  const isCollapsed = useUIStore((state) => state.sidebar.isCollapsed)
  const isPinned = useUIStore((state) => state.sidebar.isPinned)

  // 只订阅需要的 actions
  const toggleSidebar = useUIStore((state) => state.toggleSidebar)
  const toggleCollapse = useUIStore((state) => state.toggleCollapse)
  const closeSidebar = useUIStore((state) => state.closeSidebar)
  const openSidebar = useUIStore((state) => state.openSidebar)
  const pinSidebar = useUIStore((state) => state.pinSidebar)

  return {
    isOpen,
    isCollapsed,
    isPinned,
    toggleSidebar,
    toggleCollapse,
    closeSidebar,
    openSidebar,
    pinSidebar
  }
}
