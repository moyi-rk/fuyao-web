// Zustand 配置
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { type User } from '@/shared/types/common'

interface AuthStore {
  user: User | null
  token: string | null
  refreshToken?: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  clearAuth: () => void
  setAuth: (user: User, token: string, refreshToken: string) => void
  updateUser: (user: User) => void
  signup: (email: string, password: string, name: string) => Promise<void>
}
// Auth Store
export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      setAuth: (user: User, token: string, refreshToken: string) => {
        set({
          user,
          token,
          refreshToken,
          isAuthenticated: true
        })
      },

      updateUser: (userData: User) => {
        const currentUser = get().user
        set({
          user: { ...currentUser, ...userData }
        })
      },
      clearAuth: () => {
        set({
          user: null,
          token: null,
          refreshToken: null,
          isAuthenticated: false
        })
      },
      login: async (email: string, password: string) => {
        // 模拟API调用
        await new Promise((resolve) => setTimeout(resolve, 1000))

        if (email === 'admin@example.com' && password === 'password') {
          const user: User = {
            id: '1',
            email,
            name: 'Admin User',
            avatar: 'https://i.pravatar.cc/150?img=1'
          }

          set({
            user,
            token: 'fake-jwt-token',
            isAuthenticated: true
          })
        } else {
          throw new Error('Invalid credentials')
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false
        })
      },

      signup: async (email: string, password: string, name: string) => {
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const user: User = {
          id: Date.now().toString(),
          email,
          name,
          password,
          avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
        }

        set({
          user,
          token: 'fake-jwt-token',
          isAuthenticated: true
        })
      }
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      // 持久化字段
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated
      }),
      // 版本用于迁移
      version: 1,
      migrate: (persistedState, version) => {
        if (version === 0) {
          // 处理数据结构变化
        }
        return persistedState
      }
    }
  )
)

// Selectors（用于性能优化）
export const authSelectors = {
  user: (state: AuthStore) => state.user,
  token: (state: AuthStore) => state.token,
  isAuthenticated: (state: AuthStore) => state.isAuthenticated,
  userName: (state: AuthStore) => state.user?.name,
  userEmail: (state: AuthStore) => state.user?.email
}

// 在组件外使用 store 的工具函数
export const getAuthState = () => useAuthStore.getState()
export const isUserAuthenticated = () => useAuthStore.getState().isAuthenticated
