import { Navigate, Outlet } from 'react-router'
import { useAuthStore } from '../../features/auth/model/auth.store'

export function PublicGuard () {
  const { accessToken } = useAuthStore()

  if (accessToken) {
    return <Navigate to="/Painel-de-controle" replace />
  }

  return <Outlet />
}