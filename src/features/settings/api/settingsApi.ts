const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export interface SettingsStats {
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

export const settingsApi = {
  getStats: async (): Promise<SettingsStats> => {
    await delay(800)

    return {
      users: 1234,
      revenue: 56789,
      orders: 432,
      growth: 12.5
    }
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
