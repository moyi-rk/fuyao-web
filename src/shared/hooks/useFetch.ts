/*
 * Copyright (c) 2025. MoYi.
 * By MRK
 */

import { useState, useEffect } from 'react'

export const useFetch = <T>(url: string) => {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      const res = await fetch(url)
      const json = await res.json()
      setData(json)
      setLoading(false)
    }
    fetchData()
  }, [url])
  return { data, loading }
}
