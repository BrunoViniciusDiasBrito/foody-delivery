import { useAuthStore } from '../model/auth.store'

export const useAuth = () => {
  const {
    accessToken: token,
    login,
    logout
  } = useAuthStore()

  return {
    token,
    login,
    logout,
    isAuthenticated: !token
  }
}