/*
 * Copyright (c) 2025. MoYi.
 * By MRK
 */

// Components
export { LoginForm } from './components/LoginForm'
export { SignupForm } from './components/SignupForm'
export { ForgotPasswordForm } from './components/ForgotPasswordForm'
export { ProtectedRoute, RoleProtectedRoute } from './components/ProtectedRoute'
export { PasswordStrengthIndicator } from './components/PasswordStrengthIndicator'

// Hooks
export {
  useAuth,
  useLogin,
  useSignup,
  useLogout,
  useCurrentUser,
  useForgotPassword,
  useResetPassword,
  useChangePassword,
  useVerifyEmail,
  useResendVerificationEmail
} from './hooks/useAuth'
export { useAuthToken } from './hooks/useAuthToken'
export { useAuthGuard, useRoleGuard } from './hooks/useAuthGuard'

// API
export { authApi } from './api/authApi'

// Types
export type {
  LoginCredentials,
  SignupData,
  AuthResponse,
  RefreshTokenResponse,
  ForgotPasswordRequest,
  ResetPasswordData,
  ChangePasswordData,
  AuthState
} from './types/auth'
export { AuthErrorCode, AuthError } from './types/auth'

// Utils
export { tokenStorage } from './utils/tokenStorage'
export {
  isValidEmail,
  validatePassword,
  getPasswordStrength,
  handleAuthError,
  formatUserName,
  getUserInitials
} from './utils/authHelpers'
