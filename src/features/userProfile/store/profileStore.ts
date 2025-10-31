// src/features/userProfile/store/profileStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface UserPreferences {
  emailNotifications: boolean
  marketingEmails: boolean
  language: string
  timezone: string
}

interface ProfileStore {
  // 本地偏好设置（需要持久化）
  preferences: UserPreferences

  // 表单编辑状态（跨组件共享）
  isEditMode: boolean
  unsavedChanges: boolean

  // Actions
  setPreferences: (prefs: Partial<UserPreferences>) => void
  toggleEditMode: () => void
  markUnsaved: () => void
}

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set) => ({
      preferences: {
        emailNotifications: true,
        marketingEmails: false,
        language: 'en',
        timezone: 'UTC'
      },
      isEditMode: false,
      unsavedChanges: false,

      setPreferences: (prefs) =>
        set((state) => ({
          preferences: { ...state.preferences, ...prefs }
        })),

      toggleEditMode: () => set((state) => ({ isEditMode: !state.isEditMode })),

      markUnsaved: () => set({ unsavedChanges: true })
    }),
    { name: 'profile-storage' }
  )
)
