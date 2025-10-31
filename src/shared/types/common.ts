/*
 * Copyright (c) 2025. MoYi.
 * By MRK
 */
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  password?: string
  role?: string
}

export interface ApiResponse<T> {
  data: T
  msg: string
  success: boolean
}

export interface PaginationParams {
  page: number
  size: number
}
