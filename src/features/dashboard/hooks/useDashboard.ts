import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { dashboardApi, type TimeRange } from '../api/dashboardApi'

/**
 * Dashboard 统计数据 Hook
 */
export const useDashboardStats = (timeRange: TimeRange = '30d') => {
  return useQuery({
    queryKey: ['dashboardStats', timeRange],
    queryFn: () => dashboardApi.getStats(timeRange),
    staleTime: 5 * 60 * 1000, // 5 分钟
    refetchOnWindowFocus: true
  })
}

/**
 * 最近活动 Hook
 */
export const useRecentActivity = () => {
  return useQuery({
    queryKey: ['recentActivity'],
    queryFn: dashboardApi.getRecentActivity,
    refetchInterval: 30000 // 每 30 秒自动刷新
  })
}

/**
 * Dashboard 综合 Hook（推荐使用）
 */
export const useDashboard = () => {
  // 本地 UI 状态（时间范围选择）
  const [timeRange, setTimeRange] = useState<TimeRange>('30d')

  // 获取数据
  const statsQuery = useDashboardStats(timeRange)
  const activityQuery = useRecentActivity()

  return {
    // 数据
    stats: statsQuery.data,
    activities: activityQuery.data,

    // UI 状态
    timeRange,
    setTimeRange,

    // 加载状态
    isLoading: statsQuery.isLoading || activityQuery.isLoading,
    isError: statsQuery.isError || activityQuery.isError,
    error: statsQuery.error || activityQuery.error,

    // 操作
    refetch: () => {
      statsQuery.refetch()
      activityQuery.refetch()
    },

    // React Query 元数据（可选）
    isFetching: statsQuery.isFetching || activityQuery.isFetching,
    lastUpdated: statsQuery.dataUpdatedAt
  }
}
