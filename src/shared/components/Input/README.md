# Input 组件

## 概述

Input 组件是一个使用 CSS Modules 实现的表单输入组件,支持标签、错误提示、辅助文本和多种尺寸。

## 特性

- ✅ **CSS Modules**: 样式隔离,避免全局污染
- ✅ **TypeScript**: 完整的类型支持
- ✅ **多种尺寸**: sm, md, lg
- ✅ **标签支持**: 可选的 label
- ✅ **错误提示**: 错误状态和错误消息
- ✅ **辅助文本**: Helper text 支持
- ✅ **深色模式**: 自动适配深色主题
- ✅ **禁用状态**: 自动处理禁用样式
- ✅ **全宽选项**: 支持全宽布局
- ✅ **自定义样式**: 支持传入自定义 className

## 重构说明

### 之前的实现 (Tailwind + cn 工具)

```tsx
import { cn } from '@/shared/utils/cn'

<input
  className={cn(
    'w-full px-4 py-2 border rounded-md transition-colors',
    'focus:outline-none focus:ring-2 focus:ring-blue-500',
    'dark:bg-gray-800 dark:border-gray-700',
    error ? 'border-red-500' : 'border-gray-300',
    className
  )}
/>
```

**缺点**:
- 依赖 `cn` 工具函数
- Tailwind 类名内联,不易维护
- 样式逻辑混在组件中

### 现在的实现 (CSS Modules)

```tsx
import styles from './Input.module.scss'

const inputClasses = [
  styles.input,
  error && styles.inputError,
  styles[size],
  fullWidth && styles.fullWidth,
  className
].filter(Boolean).join(' ')

<input className={inputClasses} />
```

**优点**:
- ✅ 零依赖,使用标准 CSS Modules
- ✅ 样式集中在 SCSS 文件中
- ✅ 更好的样式隔离
- ✅ 支持 SCSS 特性(嵌套、变量等)

## API

### Props

```typescript
type InputSize = 'sm' | 'md' | 'lg'

interface InputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'size'
> {
  label?: string
  error?: string
  helperText?: string
  size?: InputSize
  fullWidth?: boolean
}
```

说明: 为了避免与原生 `HTMLInputElement` 的 `size` 属性(类型为 `number`)冲突,
这里通过 `Omit<..., 'size'>` 排除了原生的 `size`, 从而使用组件自定义的
`size` 尺寸枚举(`'sm' | 'md' | 'lg'`).

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `label` | `string` | - | 输入框标签 |
| `error` | `string` | - | 错误提示文本 |
| `helperText` | `string` | - | 辅助文本(无错误时显示) |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 输入框尺寸 |
| `fullWidth` | `boolean` | `true` | 是否全宽 |
| `className` | `string` | `''` | 自定义类名 |
| ...其他 HTML input 属性 | | | 如 `placeholder`, `type`, `value` 等 |

## 使用示例

### 基础用法

```tsx
import { Input } from '@/shared/components/Input'

<Input
  placeholder="Enter your name"
  onChange={(e) => console.log(e.target.value)}
/>
```

### 带标签

```tsx
<Input
  label="Username"
  placeholder="Enter your username"
/>
```

### 带错误提示

```tsx
const [error, setError] = useState('')

<Input
  label="Email"
  type="email"
  error={error}
  placeholder="Enter your email"
/>
```

### 带辅助文本

```tsx
<Input
  label="Password"
  type="password"
  helperText="Must be at least 8 characters"
  placeholder="Enter your password"
/>
```

### 不同尺寸

```tsx
<Input size="sm" placeholder="Small input" />
<Input size="md" placeholder="Medium input" />
<Input size="lg" placeholder="Large input" />
```

### 非全宽

```tsx
<Input
  fullWidth={false}
  placeholder="Not full width"
  style={{ width: '300px' }}
/>
```

### 禁用状态

```tsx
<Input
  label="Disabled Input"
  disabled
  value="Disabled value"
/>
```

### 表单集成

```tsx
import { useState } from 'react'
import { Input } from '@/shared/components/Input'
import { Button } from '@/shared/components/Button'

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({ email: '', password: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // 验证
    const newErrors = { email: '', password: '' }

    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    setErrors(newErrors)

    if (!newErrors.email && !newErrors.password) {
      // 提交表单
      console.log('Submit', { email, password })
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        placeholder="Enter your email"
      />

      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        helperText="Must be at least 8 characters"
        placeholder="Enter your password"
      />

      <Button type="submit" fullWidth>
        Login
      </Button>
    </form>
  )
}
```

## 样式定制

### 修改默认颜色

编辑 `Input.module.scss`:

```scss
.input {
  border-color: rgb(209, 213, 219); // 修改边框颜色

  &:focus {
    box-shadow: 0 0 0 2px rgb(59, 130, 246); // 修改焦点颜色
  }
}
```

### 添加图标支持

可以扩展组件以支持前缀/后缀图标:

```tsx
// InputWithIcon.tsx
export const InputWithIcon: React.FC<InputProps & { icon?: ReactNode }> = ({
  icon,
  ...props
}) => {
  return (
    <div className={styles.inputWrapper}>
      {icon && <span className={styles.icon}>{icon}</span>}
      <Input {...props} />
    </div>
  )
}
```

```scss
// InputWithIcon.module.scss
.inputWrapper {
  position: relative;

  .icon {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
  }
}
```

### 添加新尺寸

1. 在 `Input.module.scss` 中添加:

```scss
.xs {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  line-height: 1rem;
}

.xl {
  padding: 1rem 1.5rem;
  font-size: 1.25rem;
  line-height: 2rem;
}
```

2. 在 `Input.tsx` 中更新类型:

```typescript
type InputSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
```

## 样式类名

组件使用以下 CSS Modules 类名:

- `.container` - 外层容器
- `.label` - 标签样式
- `.input` - 输入框基础样式
- `.inputError` - 错误状态样式
- `.error` - 错误提示文本
- `.helperText` - 辅助文本
- `.sm`, `.md`, `.lg` - 尺寸样式
- `.fullWidth` - 全宽样式

## 深色模式

Input 组件自动支持深色模式:

```scss
.input {
  background-color: white;
  color: rgb(17, 24, 39);

  :global(.dark) & {
    background-color: rgb(31, 41, 55);
    color: white;
  }
}
```

## 可访问性

- ✅ 支持键盘导航
- ✅ Label 和 Input 正确关联
- ✅ 错误状态清晰可见
- ✅ Placeholder 提供额外提示
- ✅ 支持所有标准 input 属性

## 表单验证示例

### 使用 React Hook Form

```tsx
import { useForm } from 'react-hook-form'
import { Input } from '@/shared/components/Input'

function Form() {
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = (data) => {
    console.log(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input
        label="Email"
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /\S+@\S+\.\S+/,
            message: 'Email is invalid'
          }
        })}
        error={errors.email?.message}
      />

      <Button type="submit">Submit</Button>
    </form>
  )
}
```

### 自定义验证

```tsx
const [email, setEmail] = useState('')
const [error, setError] = useState('')

const validateEmail = (value: string) => {
  if (!value) {
    setError('Email is required')
    return false
  }
  if (!/\S+@\S+\.\S+/.test(value)) {
    setError('Email is invalid')
    return false
  }
  setError('')
  return true
}

<Input
  label="Email"
  value={email}
  onChange={(e) => {
    setEmail(e.target.value)
    validateEmail(e.target.value)
  }}
  onBlur={() => validateEmail(email)}
  error={error}
/>
```

## 性能优化

- ✅ CSS Modules 自动处理类名哈希
- ✅ 样式按需加载
- ✅ 无运行时依赖
- ✅ Tree-shakable

## 常见输入类型

### 文本输入

```tsx
<Input type="text" label="Name" />
```

### 邮箱输入

```tsx
<Input type="email" label="Email" />
```

### 密码输入

```tsx
<Input type="password" label="Password" />
```

### 数字输入

```tsx
<Input type="number" label="Age" min={0} max={120} />
```

### 电话输入

```tsx
<Input type="tel" label="Phone" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" />
```

### 日期输入

```tsx
<Input type="date" label="Birthday" />
```

### 搜索输入

```tsx
<Input type="search" label="Search" placeholder="Search..." />
```

## 文件结构

```
src/shared/components/Input/
├── Input.tsx              # 组件实现 (45 行)
├── Input.module.scss      # 样式文件 (130 行)
├── index.ts              # 导出文件
└── README.md             # 本文档
```

## 相关组件

- `Textarea` - 多行文本输入(待实现)
- `Select` - 下拉选择(待实现)
- `Checkbox` - 复选框(待实现)
- `Radio` - 单选框(待实现)

## 最佳实践

### ✅ 推荐

```tsx
// 明确的 label
<Input label="Email" type="email" />

// 有意义的 placeholder
<Input placeholder="john@example.com" />

// 适当的错误提示
<Input error="Email is required" />

// 辅助文本提供额外信息
<Input helperText="We'll never share your email" />
```

### ❌ 避免

```tsx
// 没有 label(可访问性差)
<Input placeholder="Email" />

// 错误提示不明确
<Input error="Error" />

// 过长的 placeholder
<Input placeholder="Enter your email address here to receive updates" />
```

## 故障排查

### 样式不生效

确保正确导入了 Input 组件:

```tsx
import { Input } from '@/shared/components/Input'
```

### TypeScript 错误

确保传入了正确的 props:

```tsx
// �� 正确
<Input size="sm" />

// ❌ 错误
<Input size="invalid" />
```

### 深色模式不工作

确保根元素有 `dark` 类名:

```tsx
<html className="dark">
  {/* Your app */}
</html>
```

## 更新日志

### v2.0.0 (当前版本)
- ✨ 重构为 CSS Modules
- ✨ 移除 Tailwind 依赖
- ✨ 添加尺寸变体 (sm, md, lg)
- ✨ 添加 fullWidth 选项
- ✨ 改进类型定义
- ✨ 添加完整文档

### v1.0.0
- 🎉 初始版本(基于 Tailwind + cn)
