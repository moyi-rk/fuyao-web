import { initGlobalState, type MicroAppStateActions } from 'qiankun'

// 父应用的初始state类型定义
export interface GlobalState {
  user: {
    name: string
  }
  ignore: string
  num: number
}

// 扩展 qiankun 的 actions 类型,添加 getGlobalState 方法
export interface ExtendedActions extends MicroAppStateActions {
  getGlobalState(): GlobalState
  getGlobalState<K extends keyof GlobalState>(key: K): GlobalState[K]
}

// 父应用的初始state
export const initialState: GlobalState = {
  user: {
    name: 'foqa'
  },
  ignore: 'foqa',
  num: 0
}

// 初始化 qiankun 的全局状态管理
const actions = initGlobalState(initialState) as ExtendedActions

// 用于存储当前状态的变量(供子应用使用)
let currentState: GlobalState = { ...initialState }

// 监听状态变化并更新 currentState
actions.onGlobalStateChange((newState) => {
  currentState = { ...newState } as GlobalState
})

// 定义一个获取state的方法下发到子应用
// eslint-disable-next-line @typescript-eslint/no-explicit-any
actions.getGlobalState = (key?: keyof GlobalState): any => {
  // 有key，表示取globalState下的某个子级对象
  // 无key，表示取全部
  if (key) {
    return currentState[key]
  }
  return currentState
}

export default actions
