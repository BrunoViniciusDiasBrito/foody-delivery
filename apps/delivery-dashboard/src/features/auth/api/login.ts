import type { User } from '@/entities/user'
import { api } from '@/shared/api'

const path = "/auth/login"

export const loginApi = async (email: string, password: string): Promise<User> => {
  const response = await api.post(path, { email, password })
  return response.data
}