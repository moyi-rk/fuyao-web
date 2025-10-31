import store from './actions'

const microApps = [
  {
    name: 'appDm',
    entry: import.meta.env.DEV ? '//localhost:31000/fy-dm' : '//localhost:31237/fy-dm',
    activeRule: '/fy-dm'
  },
  {
    name: 'appDdmp',
    entry: import.meta.env.DEV ? '/fy-ddmp' : '//localhost:3000/fy-ddmp',
    activeRule: '/fy-ddmp'
  }
]

const fuyaoApps = microApps.map((item) => {
  return {
    ...item,
    container: '#fuyao_micro',
    props: {
      // 应用名称
      name: item.name,
      // 基础路由
      routerBase: item.activeRule,
      // 下发 getGlobalState 方法
      getGlobalState: store.getGlobalState,
      // 下发全局 actions
      actions: store,
      // 主应用信息
      app: {
        name: 'main-app',
        version: '1.0.0'
      }
    }
  }
})

export default fuyaoApps
