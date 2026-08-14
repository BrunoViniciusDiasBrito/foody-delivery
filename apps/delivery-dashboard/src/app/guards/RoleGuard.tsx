import { Navigate, Outlet, useMatches } from 'react-router';
import type { Role } from '../../entities/user/roles.enum';
import { useAuthStore } from '@/features/auth/model/auth.store';

type RouteHandle = {
  roles: Role[]
}

export function RoleGuard () {
  const { user } = useAuthStore()
  const matches = useMatches()
  const hasRole = matches[5].handle as RouteHandle

  if (user === null) return <Navigate to="/403" replace />
  if (!hasRole.roles.includes(user?.role)) {
    return <Navigate to="/403" replace />
  }

  return <Outlet />
}