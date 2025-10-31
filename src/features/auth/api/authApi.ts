import { type User } from '@/shared/types/common'
import {
  type LoginCredentials,
  type SignupData,
  type AuthResponse,
  type RefreshTokenResponse,
  type ForgotPasswordRequest,
  type ResetPasswordData,
  type ChangePasswordData,
  AuthError,
  AuthErrorCode
} from '../types/auth'
import { tokenStorage } from '../utils/tokenStorage'

// 模拟 API 延迟
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// 模拟用户数据库
const mockUsers = new Map<string, { password: string; user: User }>([
  [
    'admin@example.com',
    {
      password: 'password',
      user: {
        id: '1',
        email: 'admin@example.com',
        name: 'Admin User',
        avatar: 'https://i.pravatar.cc/150?img=1'
      }
    }
  ]
])

export const authApi = {
  // 登录
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    await delay(1000)

    const userRecord = mockUsers.get(credentials.email)

    if (!userRecord || userRecord.password !== credentials.password) {
      throw new AuthError('Invalid email or password', AuthErrorCode.INVALID_CREDENTIALS, 401)
    }

    const token = `jwt-token-${Date.now()}-${Math.random()}`
    const refreshToken = `refresh-token-${Date.now()}-${Math.random()}`
    const expiresIn = 3600 // 1 hour

    return {
      user: userRecord.user,
      token,
      refreshToken,
      expiresIn
    }
  },

  // 注册
  signup: async (data: SignupData): Promise<AuthResponse> => {
    await delay(1000)

    if (mockUsers.has(data.email)) {
      throw new AuthError('Email already exists', AuthErrorCode.EMAIL_ALREADY_EXISTS, 409)
    }

    const newUser: User = {
      id: Date.now().toString(),
      email: data.email,
      name: data.name,
      avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
    }

    mockUsers.set(data.email, {
      password: data.password,
      user: newUser
    })

    const token = `jwt-token-${Date.now()}-${Math.random()}`
    const refreshToken = `refresh-token-${Date.now()}-${Math.random()}`
    const expiresIn = 3600

    return {
      user: newUser,
      token,
      refreshToken,
      expiresIn
    }
  },

  // 获取当前用户
  getCurrentUser: async (): Promise<User> => {
    await delay(500)

    const token = tokenStorage.getToken()
    if (!token) {
      throw new AuthError('No token found', AuthErrorCode.INVALID_TOKEN, 401)
    }

    if (tokenStorage.isTokenExpired()) {
      throw new AuthError('Token expired', AuthErrorCode.TOKEN_EXPIRED, 401)
    }

    // 返回默认用户（实际应该从 token 解析）
    const userRecord = mockUsers.get('admin@example.com')
    if (!userRecord) {
      throw new AuthError('User not found', AuthErrorCode.USER_NOT_FOUND, 404)
    }

    return userRecord.user
  },

  // 刷新 Token
  refreshToken: async (refreshToken: string): Promise<RefreshTokenResponse> => {
    await delay(500)

    if (!refreshToken) {
      throw new AuthError('No refresh token provided', AuthErrorCode.INVALID_TOKEN, 401)
    }

    const newToken = `jwt-token-${Date.now()}-${Math.random()}`
    const newRefreshToken = `refresh-token-${Date.now()}-${Math.random()}`
    const expiresIn = 3600

    return {
      token: newToken,
      refreshToken: newRefreshToken,
      expiresIn
    }
  },

  // 登出
  logout: async (): Promise<void> => {
    await delay(300)
    tokenStorage.clearAll()
  },

  // 忘记密码
  forgotPassword: async (data: ForgotPasswordRequest): Promise<{ message: string }> => {
    await delay(1000)

    if (!mockUsers.has(data.email)) {
      throw new AuthError('User not found', AuthErrorCode.USER_NOT_FOUND, 404)
    }

    return {
      message: 'Password reset link sent to your email'
    }
  },

  // 重置密码
  resetPassword: async (data: ResetPasswordData): Promise<{ message: string }> => {
    await delay(1000)

    if (data.password !== data.confirmPassword) {
      throw new AuthError('Passwords do not match', AuthErrorCode.UNKNOWN_ERROR, 400)
    }

    return {
      message: 'Password reset successfully'
    }
  },

  // 更改密码
  changePassword: async (data: ChangePasswordData): Promise<{ message: string }> => {
    await delay(1000)

    const token = tokenStorage.getToken()
    if (!token) {
      throw new AuthError('Not authenticated', AuthErrorCode.INVALID_TOKEN, 401)
    }

    if (data.newPassword !== data.confirmPassword) {
      throw new AuthError('Passwords do not match', AuthErrorCode.UNKNOWN_ERROR, 400)
    }

    return {
      message: 'Password changed successfully'
    }
  },

  // 验证邮箱
  verifyEmail: async (token: string): Promise<{ message: string; token?: string }> => {
    await delay(1000)

    return {
      token,
      message: 'Email verified successfully'
    }
  },

  // 重发验证邮件
  resendVerificationEmail: async (): Promise<{ message: string }> => {
    await delay(1000)

    return {
      message: 'Verification email sent'
    }
  }
}
