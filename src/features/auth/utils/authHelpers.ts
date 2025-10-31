import { AuthError, AuthErrorCode } from '../types/auth'

// 验证邮箱格式
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// 验证密码强度
export const validatePassword = (
  password: string
): {
  isValid: boolean
  errors: string[]
} => {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long')
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter')
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter')
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number')
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    errors.push('Password must contain at least one special character')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

// 获取密码强度
export const getPasswordStrength = (
  password: string
): {
  strength: 'weak' | 'medium' | 'strong' | 'very-strong'
  score: number
} => {
  let score = 0

  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[A-Z]/.test(password)) score++
  if (/[a-z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++

  let strength: 'weak' | 'medium' | 'strong' | 'very-strong'
  if (score <= 2) strength = 'weak'
  else if (score <= 4) strength = 'medium'
  else if (score <= 5) strength = 'strong'
  else strength = 'very-strong'

  return { strength, score }
}

// 处理认证错误
export const handleAuthError = (error: unknown): AuthError => {
  if (error instanceof AuthError) {
    return error
  }

  if (error instanceof Error) {
    // 根据错误消息判断错误类型
    if (error.message.includes('Invalid credentials')) {
      return new AuthError('Invalid email or password', AuthErrorCode.INVALID_CREDENTIALS, 401)
    }
    if (error.message.includes('User not found')) {
      return new AuthError('User not found', AuthErrorCode.USER_NOT_FOUND, 404)
    }
    if (error.message.includes('Email already exists')) {
      return new AuthError('Email already exists', AuthErrorCode.EMAIL_ALREADY_EXISTS, 409)
    }
    if (error.message.includes('Token expired')) {
      return new AuthError('Session expired. Please login again', AuthErrorCode.TOKEN_EXPIRED, 401)
    }
    if (error.message.includes('Network')) {
      return new AuthError(
        'Network error. Please check your connection',
        AuthErrorCode.NETWORK_ERROR,
        0
      )
    }

    return new AuthError(error.message, AuthErrorCode.UNKNOWN_ERROR)
  }

  return new AuthError('An unknown error occurred', AuthErrorCode.UNKNOWN_ERROR)
}

// 格式化用户名
export const formatUserName = (name: string): string => {
  return name
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

// 生成用户首字母头像
export const getUserInitials = (name: string): string => {
  const names = name.trim().split(' ')
  if (names.length === 1) {
    return names[0].charAt(0).toUpperCase()
  }
  return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase()
}
