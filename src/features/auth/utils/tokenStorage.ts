const TOKEN_KEY = 'auth_token'
const REFRESH_TOKEN_KEY = 'auth_refresh_token'
const TOKEN_EXPIRY_KEY = 'auth_token_expiry'

export const tokenStorage = {
  // 获取 Token
  getToken: (): string | null => {
    try {
      return localStorage.getItem(TOKEN_KEY)
    } catch (error) {
      console.error('Error getting token:', error)
      return null
    }
  },

  // 设置 Token
  setToken: (token: string, expiresIn?: number): void => {
    try {
      localStorage.setItem(TOKEN_KEY, token)

      if (expiresIn) {
        const expiryTime = Date.now() + expiresIn * 1000
        localStorage.setItem(TOKEN_EXPIRY_KEY, expiryTime.toString())
      }
    } catch (error) {
      console.error('Error setting token:', error)
    }
  },

  // 移除 Token
  removeToken: (): void => {
    try {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(TOKEN_EXPIRY_KEY)
    } catch (error) {
      console.error('Error removing token:', error)
    }
  },

  // 检查 Token 是否过期
  isTokenExpired: (): boolean => {
    try {
      const expiryTime = localStorage.getItem(TOKEN_EXPIRY_KEY)
      if (!expiryTime) return false

      return Date.now() > parseInt(expiryTime, 10)
    } catch (error) {
      console.error('Error checking token expiry:', error)
      return true
    }
  },

  // Refresh Token
  getRefreshToken: (): string | null => {
    try {
      return localStorage.getItem(REFRESH_TOKEN_KEY)
    } catch (error) {
      console.error('Error getting refresh token:', error)
      return null
    }
  },

  setRefreshToken: (refreshToken: string): void => {
    try {
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
    } catch (error) {
      console.error('Error setting refresh token:', error)
    }
  },

  removeRefreshToken: (): void => {
    try {
      localStorage.removeItem(REFRESH_TOKEN_KEY)
    } catch (error) {
      console.error('Error removing refresh token:', error)
    }
  },

  // 清除所有认证数据
  clearAll: (): void => {
    tokenStorage.removeToken()
    tokenStorage.removeRefreshToken()
  }
}
