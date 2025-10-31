## 项目结构
```
src/
├── app/ # 应用级配置
│ ├── App.tsx
│ ├── routes.tsx # 路由配置
│ ├── providers.tsx # 全局Provider
│ └── store.ts # Redux/Zustand配置
│
├── features/ # 功能模块
│ ├── auth/
│ │ ├── components/
│ │ │ ├── LoginForm.tsx
│ │ │ ├── SignupForm.tsx
│ │ │ └── index.ts
│ │ ├── hooks/
│ │ │ ├── useAuth.ts
│ │ │ └── useAuthToken.ts
│ │ ├── api/
│ │ │ └── authApi.ts
│ │ ├── types/
│ │ │ └── auth.ts # TypeScript类型定义
│ │ ├── __tests__/ # 测试文件紧邻源文件
│ │ │ ├── useAuth.test.ts
│ │ │ └── LoginForm.test.ts
│ │ ├── constants.ts # 常量
│ │ └── index.ts # 统一导出
│ │
│ ├── dashboard/
│ │ ├── components/
│ │ │ ├── DashboardLayout.tsx
│ │ │ ├── StatCard.tsx
│ │ │ └── index.ts
│ │ ├── hooks/
│ │ │ └── useSettings.ts
│ │ ├── api/
│ │ │ └── settingsApi.ts
│ │ └── index.ts
│ │
│ └── userProfile/
│ ├── components/
│ ├── hooks/
│ ├── api/
│ └── index.ts
│
├── shared/ # 共享资源
│ ├── components/ # 基础UI组件库
│ │ ├── Button.tsx
│ │ ├── Modal.tsx
│ │ ├── Input.tsx
│ │ └── index.ts
│ ├── hooks/ # 通用hook
│ │ ├── useFetch.ts
│ │ ├── useLocalStorage.ts
│ │ └── index.ts
│ ├── utils/ # 工具函数
│ │ ├── formatDate.ts
│ │ ├── parseJSON.ts
│ │ └── index.ts
│ ├── types/ # 全局类型定义
│ │ └── common.ts
│ └── constants/ # 全局常量
│ └── config.ts
│
├── assets/ # 静态资源
│ ├── images/
│ ├── icons/
│ └── fonts/
│
└── styles/ # 全局样式 
├── global.css 
└── tailwind.config.ts

```
