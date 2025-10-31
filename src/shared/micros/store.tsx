/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import actions, { initialState, type GlobalState } from './actions'

// 创建 Context 类型定义
interface GlobalStateContextType {
  state: GlobalState
  setGlobalState: (state: Partial<GlobalState>) => void
  getGlobalState: <K extends keyof GlobalState>(
    key?: K
  ) => K extends keyof GlobalState ? GlobalState[K] : GlobalState
}

// 创建 Context
const GlobalStateContext = createContext<GlobalStateContextType | null>(null)

// Provider 组件
export function GlobalStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GlobalState>(initialState)

  useEffect(() => {
    const listener = (newState: Record<string, any>, prev: Record<string, any>) => {
      // state: 变更后的状态; prev 变更前的状态
      console.log('main change', JSON.stringify(newState), JSON.stringify(prev))
      setState({ ...newState } as GlobalState)
    }

    actions.onGlobalStateChange(listener)

    return () => {
      actions.offGlobalStateChange()
    }
  }, [])

  return (
    <GlobalStateContext.Provider
      value={{
        state,
        setGlobalState: actions.setGlobalState,
        getGlobalState: actions.getGlobalState
      }}
    >
      {children}
    </GlobalStateContext.Provider>
  )
}

// 自定义 Hook
export function useGlobalState() {
  const context = useContext(GlobalStateContext)
  if (!context) {
    throw new Error('useGlobalState must be used within GlobalStateProvider')
  }
  return context
}
