import { create } from 'zustand'
import { persist, devtools, createJSONStorage } from 'zustand/middleware'

/**
 * 侧边栏状态
 */
interface SidebarState {
  isOpen: boolean // 移动端侧边栏是否打开
  isCollapsed: boolean // 桌面端侧边栏是否折叠
  isPinned: boolean // 是否固定侧边栏
}

/**
 * 模态框堆栈项
 */
interface ModalItem {
  id: string
  component?: string
  props?: Record<string, any>
}

/**
 * UI Store - 全局 UI 状态管理
 */
interface UIStore {
  // Sidebar State
  sidebar: SidebarState

  // Modal State
  modalStack: ModalItem[]

  // Toast/Notification State (如果不使用 Provider)
  notifications: Array<{
    id: string
    type: 'success' | 'error' | 'info' | 'warning'
    message: string
  }>

  // Theme State (如果不使用 Provider)
  isDarkMode: boolean

  // ============ Sidebar Actions ============
  openSidebar: () => void
  closeSidebar: () => void
  toggleSidebar: () => void
  collapseSidebar: (collapsed?: boolean) => void
  toggleCollapse: () => void
  pinSidebar: (pinned: boolean) => void

  // ============ Modal Actions ============
  openModal: (modal: ModalItem) => void
  closeModal: (modalId: string) => void
  closeAllModals: () => void
  closeTopModal: () => void

  // ============ Notification Actions ============
  addNotification: (notification: Omit<UIStore['notifications'][0], 'id'>) => void
  removeNotification: (id: string) => void
  clearNotifications: () => void

  // ============ Theme Actions ============
  toggleTheme: () => void
  setTheme: (isDark: boolean) => void

  // ============ Reset ============
  reset: () => void
}

/**
 * 初始状态
 */
const initialState = {
  sidebar: {
    isOpen: true,
    isCollapsed: false,
    isPinned: true
  },
  modalStack: [],
  notifications: [],
  isDarkMode: false
}

/**
 * UI Store 实现
 */
export const useUIStore = create<UIStore>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        // ============ Sidebar Actions ============
        openSidebar: () =>
          set(
            (state) => ({
              sidebar: { ...state.sidebar, isOpen: true }
            }),
            false,
            'openSidebar'
          ),

        closeSidebar: () =>
          set(
            (state) => ({
              sidebar: { ...state.sidebar, isOpen: false }
            }),
            false,
            'closeSidebar'
          ),

        toggleSidebar: () =>
          set(
            (state) => ({
              sidebar: { ...state.sidebar, isOpen: !state.sidebar.isOpen }
            }),
            false,
            'toggleSidebar'
          ),

        collapseSidebar: (collapsed) =>
          set(
            (state) => ({
              sidebar: {
                ...state.sidebar,
                isCollapsed: collapsed !== undefined ? collapsed : !state.sidebar.isCollapsed
              }
            }),
            false,
            'collapseSidebar'
          ),

        toggleCollapse: () =>
          set(
            (state) => ({
              sidebar: { ...state.sidebar, isCollapsed: !state.sidebar.isCollapsed }
            }),
            false,
            'toggleCollapse'
          ),

        pinSidebar: (pinned) =>
          set(
            (state) => ({
              sidebar: { ...state.sidebar, isPinned: pinned }
            }),
            false,
            'pinSidebar'
          ),

        // ============ Modal Actions ============
        openModal: (modal) =>
          set(
            (state) => ({
              modalStack: [...state.modalStack, modal]
            }),
            false,
            'openModal'
          ),

        closeModal: (modalId) =>
          set(
            (state) => ({
              modalStack: state.modalStack.filter((m) => m.id !== modalId)
            }),
            false,
            'closeModal'
          ),

        closeAllModals: () => set({ modalStack: [] }, false, 'closeAllModals'),

        closeTopModal: () =>
          set(
            (state) => ({
              modalStack: state.modalStack.slice(0, -1)
            }),
            false,
            'closeTopModal'
          ),

        // ============ Notification Actions ============
        addNotification: (notification) => {
          const id = `notif-${Date.now()}-${Math.random()}`
          set(
            (state) => ({
              notifications: [...state.notifications, { ...notification, id }]
            }),
            false,
            'addNotification'
          )

          // 自动移除通知（3秒后）
          setTimeout(() => {
            get().removeNotification(id)
          }, 3000)
        },

        removeNotification: (id) =>
          set(
            (state) => ({
              notifications: state.notifications.filter((n) => n.id !== id)
            }),
            false,
            'removeNotification'
          ),

        clearNotifications: () => set({ notifications: [] }, false, 'clearNotifications'),

        // ============ Theme Actions ============
        toggleTheme: () =>
          set((state) => ({ isDarkMode: !state.isDarkMode }), false, 'toggleTheme'),

        setTheme: (isDark) => set({ isDarkMode: isDark }, false, 'setTheme'),

        // ============ Reset ============
        reset: () => set(initialState, false, 'reset')
      }),
      {
        name: 'ui-storage',
        storage: createJSONStorage(() => localStorage),
        // 只持久化部分状态
        partialize: (state) => ({
          sidebar: {
            isCollapsed: state.sidebar.isCollapsed,
            isPinned: state.sidebar.isPinned
          },
          isDarkMode: state.isDarkMode
        }),
        version: 1
      }
    ),
    {
      name: 'UIStore',
      enabled: import.meta.env.DEV // 只在开发环境启用 devtools
    }
  )
)

// ============ Selectors ============
export const uiSelectors = {
  sidebar: (state: UIStore) => state.sidebar,
  isSidebarOpen: (state: UIStore) => state.sidebar.isOpen,
  isSidebarCollapsed: (state: UIStore) => state.sidebar.isCollapsed,
  isSidebarPinned: (state: UIStore) => state.sidebar.isPinned,
  modalStack: (state: UIStore) => state.modalStack,
  hasOpenModals: (state: UIStore) => state.modalStack.length > 0,
  topModal: (state: UIStore) => state.modalStack[state.modalStack.length - 1],
  isDarkMode: (state: UIStore) => state.isDarkMode
}

// ============ 工具函数 ============
export const getUIState = () => useUIStore.getState()
export const isSidebarOpen = () => useUIStore.getState().sidebar.isOpen
export const isSidebarCollapsed = () => useUIStore.getState().sidebar.isCollapsed
