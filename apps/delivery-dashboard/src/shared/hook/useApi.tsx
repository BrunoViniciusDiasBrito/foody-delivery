import { useCallback, useState } from 'react'

export const useApi = <T, G> (apiCall: (...args: G[]) => Promise<T>) => {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<unknown>(null)

  const execute = useCallback(async (...args: G[]) => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiCall(...args)
      setData(response)
    } catch (error) {
      setError(error)
    } finally {
      setLoading(false)
    }
  }, [apiCall])

  return { data, loading, error, execute }
}