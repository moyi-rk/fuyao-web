import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

interface LoadingContextType {
  isLoading: boolean
  loadingMessage: string
  setLoading: (loading: boolean, message?: string) => void
  withLoading: <T>(promise: Promise<T>, message?: string) => Promise<T>
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined)

interface LoadingProviderProps {
  children: ReactNode
}

export const LoadingProvider: React.FC<LoadingProviderProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false)
  const [loadingMessage, setLoadingMessage] = useState('Loading...')

  const setLoading = useCallback((loading: boolean, message: string = 'Loading...') => {
    setIsLoading(loading)
    setLoadingMessage(message)
  }, [])

  // 包装异步操作，自动显示/隐藏加载状态
  const withLoading = useCallback(
    async <T,>(promise: Promise<T>, message: string = 'Loading...'): Promise<T> => {
      setLoading(true, message)
      try {
        const result = await promise
        return result
      } finally {
        setLoading(false)
      }
    },
    [setLoading]
  )

  return (
    <LoadingContext.Provider value={{ isLoading, loadingMessage, setLoading, withLoading }}>
      {children}
      {isLoading && <LoadingOverlay message={loadingMessage} />}
    </LoadingContext.Provider>
  )
}

// Loading Overlay Component
interface LoadingOverlayProps {
  message: string
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ message }) => {
  const overlay = (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center
        justify-center z-[9998] animate-fade-in"
      role="alert"
      aria-busy="true"
      aria-live="assertive"
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8
        flex flex-col items-center space-y-4 max-w-sm mx-4"
      >
        {/* Spinner */}
        <div className="relative">
          <div
            className="w-16 h-16 border-4 border-gray-200 dark:border-gray-700
            rounded-full"
          ></div>
          <div
            className="w-16 h-16 border-4 border-blue-500 border-t-transparent
            rounded-full animate-spin absolute top-0 left-0"
          ></div>
        </div>

        {/* Message */}
        <p className="text-gray-700 dark:text-gray-300 font-medium text-center">{message}</p>

        {/* Loading dots */}
        <div className="flex space-x-2">
          <div
            className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
            style={{ animationDelay: '0ms' }}
          ></div>
          <div
            className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
            style={{ animationDelay: '150ms' }}
          ></div>
          <div
            className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
            style={{ animationDelay: '300ms' }}
          ></div>
        </div>
      </div>
    </div>
  )

  return createPortal(overlay, document.body)
}

// Hook
export const useLoading = () => {
  const context = useContext(LoadingContext)
  if (!context) {
    throw new Error('useLoading must be used within LoadingProvider')
  }
  return context
}
