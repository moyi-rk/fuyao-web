import type { User } from '@/shared/types/common.ts'
import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/app/store'

interface UseAuthGuardOptions {
  redirectTo?: string
  requireAuth?: boolean
  showToast?: boolean
}

export const useAuthGuard = (options: UseAuthGuardOptions = {}) => {
  const { redirectTo = '/login', requireAuth = true, showToast: shouldShowToast = true } = options

  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated } = useAuthStore()

  useEffect(() => {
    if (requireAuth && !isAuthenticated) {
      if (shouldShowToast) {
        console.log('Please login to access this page', 'warning')
      }
      navigate(redirectTo, {
        state: { from: location.pathname },
        replace: true
      })
    }
  }, [isAuthenticated, requireAuth, navigate, redirectTo, location, console.log, shouldShowToast])

  return {
    isAuthenticated,
    isProtected: requireAuth
  }
}

// Hook for role-based access control
export const useRoleGuard = (allowedRoles: string[]) => {
  const { user, isAuthenticated } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      console.log('Please login to access this page', 'warning')
      navigate('/login')
      return
    }

    // 这里假设 user 对象有 role 属性
    const userRole = (user as User)?.role
    if (userRole && !allowedRoles.includes(userRole)) {
      console.log('You do not have permission to access this page', 'error')
      navigate('/dashboard')
    }
  }, [user, isAuthenticated, allowedRoles, navigate])

  return {
    hasAccess: user && allowedRoles.includes((user as User)?.role || '')
  }
}
