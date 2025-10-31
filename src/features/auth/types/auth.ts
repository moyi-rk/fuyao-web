import { type User } from '@/shared/types/common'

// 登录凭证
export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

// 注册数据
export interface SignupData {
  name: string
  email: string
  password: string
  confirmPassword?: string
}

// 认证响应
export interface AuthResponse {
  user: User
  token: string
  refreshToken?: string
  expiresIn?: number // Token 过期时间（秒）
}

// 刷新 Token 响应
export interface RefreshTokenResponse {
  token: string
  refreshToken?: string
  expiresIn?: number
}

// 密码重置请求
export interface ForgotPasswordRequest {
  email: string
}

// 重置密码数据
export interface ResetPasswordData {
  token: string
  password: string
  confirmPassword: string
}

// 更改密码数据
export interface ChangePasswordData {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

// 认证状态
export interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

// 认证错误类型
export enum AuthErrorCode {
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  EMAIL_ALREADY_EXISTS = 'EMAIL_ALREADY_EXISTS',
  INVALID_TOKEN = 'INVALID_TOKEN',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  NETWORK_ERROR = 'NETWORK_ERROR',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR'
}

// 认证错误
export class AuthError extends Error {
  constructor(
    message: string,
    public code: AuthErrorCode,
    public statusCode?: number
  ) {
    super(message)
    this.name = 'AuthError'
  }
}
