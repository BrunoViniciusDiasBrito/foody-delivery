import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../features/auth';

export function PrivateGuard () {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to='/Entrar' replace />
  }

  return <Outlet />
}