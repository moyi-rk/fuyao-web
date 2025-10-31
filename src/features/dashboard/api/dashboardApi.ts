// 类型定义
export type TimeRange = '7d' | '30d' | '90d' | '1y'

export interface DashboardStats {
  users: number
  revenue: number
  orders: number
  growth: number
}

export interface RecentActivity {
  id: string
  type: 'user' | 'order' | 'revenue'
  message: string
  timestamp: Date
}

// 模拟延迟
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// 根据时间范围生成数据
const generateStatsByTimeRange = (timeRange: TimeRange): DashboardStats => {
  const multipliers = {
    '7d': 0.5,
    '30d': 1,
    '90d': 2.5,
    '1y': 10
  }

  const multiplier = multipliers[timeRange]

  return {
    users: Math.floor(1234 * multiplier),
    revenue: Math.floor(56789 * multiplier),
    orders: Math.floor(432 * multiplier),
    growth: 12.5 + multiplier * 2
  }
}

// API 函数
export const dashboardApi = {
  getStats: async (timeRange: TimeRange = '30d'): Promise<DashboardStats> => {
    await delay(800)
    return generateStatsByTimeRange(timeRange)
  },

  getRecentActivity: async (): Promise<RecentActivity[]> => {
    await delay(600)

    return [
      {
        id: '1',
        type: 'user',
        message: 'New user registered: john@example.com',
        timestamp: new Date(Date.now() - 1000 * 60 * 5)
      },
      {
        id: '2',
        type: 'order',
        message: 'Order #1234 completed',
        timestamp: new Date(Date.now() - 1000 * 60 * 15)
      },
      {
        id: '3',
        type: 'revenue',
        message: 'Payment received: $299.99',
        timestamp: new Date(Date.now() - 1000 * 60 * 30)
      },
      {
        id: '4',
        type: 'user',
        message: 'New user registered: sarah@example.com',
        timestamp: new Date(Date.now() - 1000 * 60 * 45)
      }
    ]
  }
}
