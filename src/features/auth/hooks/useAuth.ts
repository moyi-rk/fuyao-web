import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../api/authApi'
import { useAuthStore } from '@/app/store'
import { tokenStorage } from '@/features/auth'

// ============ 登录 ============
export const useLogin = () => {
  // const navigate = useNavigate()
  const { setAuth } = useAuthStore()

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      // 保存 Token
      tokenStorage.setToken(data.token, data.expiresIn)
      if (data.refreshToken) {
        tokenStorage.setRefreshToken(data.refreshToken)
      }

      // 更新 Zustand Store
      setAuth(data.user, data.token, data.refreshToken || '')
    },
    onError: (error: Error) => {
      console.log('>>>----------useAuth.ts--------->26 <==> error:', error)
    }
  })
}

// ============ 注册 ============
export const useSignup = () => {
  // const navigate = useNavigate()
  const { setAuth } = useAuthStore()

  return useMutation({
    mutationFn: authApi.signup,
    onSuccess: (data) => {
      tokenStorage.setToken(data.token, data.expiresIn)
      if (data.refreshToken) {
        tokenStorage.setRefreshToken(data.refreshToken)
      }

      setAuth(data.user, data.token, data.refreshToken || '')
    },
    onError: (error: Error) => {
      console.log('>>>----------useAuth.ts--------->45 <==> error:', error)
    }
  })
}

// ============ 登出 ============
export const useLogout = () => {
  const navigate = useNavigate()
  const { logout: logoutStore } = useAuthStore()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      // 清除 Store
      logoutStore()

      // 清除所有查询缓存
      queryClient.clear()

      navigate('/login')
    },
    onError: (error: Error) => {
      console.log('>>>----------useAuth.ts--------->66 <==> error:', error)
    }
  })
}

// ============ 获取当前用户 ============
export const useCurrentUser = () => {
  const { isAuthenticated, token } = useAuthStore()
  // const { logout } = useAuthStore()

  return useQuery({
    queryKey: ['currentUser', token],
    queryFn: authApi.getCurrentUser,
    enabled: isAuthenticated && !!token,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: false,
    refetchOnWindowFocus: true
    // onSuccess: (user: User) => {
    //   console.log('>>>----------useAuth.ts--------->88 <==> user:', user)
    //   // 更新用户信息
    //   const currentToken = tokenStorage.getToken()
    //   const refreshToken = tokenStorage.getRefreshToken()
    //   if (currentToken) {
    //     setAuth(user, currentToken, refreshToken ?? '')
    //   }
    // },
    // onError: () => {
    //   // Token 无效或过期，登出
    //   logout()
    // }
  })
}

// ============ 忘记密码 ============
export const useForgotPassword = () => {
  return useMutation({
    mutationFn: authApi.forgotPassword,
    onSuccess: (data) => {
      console.log('>>>----------useAuth.ts--------->100 <==> data:', data)
    },
    onError: (error: Error) => {
      console.log('>>>----------useAuth.ts--------->103 <==> error:', error)
    }
  })
}

// ============ 重置密码 ============
export const useResetPassword = () => {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: authApi.resetPassword,
    onSuccess: (data) => {
      console.log('>>>----------useAuth.ts--------->111 <==> data:', data)
      navigate('/login')
    },
    onError: (error: Error) => {
      console.log('>>>----------useAuth.ts--------->114 <==> error:', error)
    }
  })
}

// ============ 更改密码 ============
export const useChangePassword = () => {
  return useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: (data) => {
      console.log('>>>----------useAuth.ts--------->122 <==> data:', data)
    },
    onError: (error: Error) => {
      console.log('>>>----------useAuth.ts--------->126 <==> error:', error)
    }
  })
}

// ============ 验证邮箱 ============
export const useVerifyEmail = () => {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: authApi.verifyEmail,
    onSuccess: (data) => {
      console.log('>>>----------useAuth.ts--------->133 <==> data:', data)
      navigate('/dashboard')
    },
    onError: (error: Error) => {
      console.log('>>>----------useAuth.ts--------->136 <==> error:', error)
    }
  })
}

// ============ 重发验证邮件 ============
export const useResendVerificationEmail = () => {
  return useMutation({
    mutationFn: authApi.resendVerificationEmail,
    onSuccess: (data) => {
      console.log(data.message, 'success')
    },
    onError: (error: Error) => {
      console.log(error.message || 'Failed to resend verification email', 'error')
    }
  })
}

// ============ 综合 Auth Hook ============
export const useAuth = () => {
  const authStore = useAuthStore()
  const loginMutation = useLogin()
  const signupMutation = useSignup()
  const logoutMutation = useLogout()
  const { data: currentUser, isLoading: isLoadingUser } = useCurrentUser()

  return {
    // State
    user: authStore.user || currentUser,
    token: authStore.token,
    isAuthenticated: authStore.isAuthenticated,
    isLoading: loginMutation.isPending || signupMutation.isPending || isLoadingUser,

    // Actions
    login: loginMutation.mutate,
    loginAsync: loginMutation.mutateAsync,
    signup: signupMutation.mutate,
    signupAsync: signupMutation.mutateAsync,
    logout: logoutMutation.mutate,

    // Mutation states
    isLoggingIn: loginMutation.isPending,
    isSigningUp: signupMutation.isPending,
    isLoggingOut: logoutMutation.isPending,

    // Errors
    loginError: loginMutation.error,
    signupError: signupMutation.error,
    logoutError: logoutMutation.error
  }
}
