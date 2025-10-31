import { useEffect, useCallback } from 'react'
import { useMutation } from '@tanstack/react-query'
import { authApi } from '../api/authApi'
import { tokenStorage } from '../utils/tokenStorage'
import { useAuthStore } from '@/app/store'

export const useAuthToken = () => {
  const { logout } = useAuthStore()

  // 刷新 Token Mutation
  const refreshTokenMutation = useMutation({
    mutationFn: authApi.refreshToken,
    onSuccess: (data) => {
      tokenStorage.setToken(data.token, data.expiresIn)
      if (data.refreshToken) {
        tokenStorage.setRefreshToken(data.refreshToken)
      }
    },
    onError: () => {
      logout()
    }
  })

  // 刷新 Token
  const refreshToken = useCallback(async () => {
    const currentRefreshToken = tokenStorage.getRefreshToken()
    if (!currentRefreshToken) {
      logout()
      return
    }

    try {
      await refreshTokenMutation.mutateAsync(currentRefreshToken)
    } catch (error) {
      console.log('>>>----------useAuthToken.ts--------->35 <==> error:', error)
      logout()
    }
  }, [refreshTokenMutation, logout])

  // 检查 Token 是否即将过期并自动刷新
  useEffect(() => {
    const checkTokenExpiry = () => {
      if (tokenStorage.isTokenExpired()) {
        refreshToken()
      }
    }

    // 每 5 分钟检查一次
    const interval = setInterval(checkTokenExpiry, 5 * 60 * 1000)

    // 初始检查
    checkTokenExpiry()

    return () => clearInterval(interval)
  }, [refreshToken])

  return {
    refreshToken,
    isRefreshing: refreshTokenMutation.isPending
  }
}
