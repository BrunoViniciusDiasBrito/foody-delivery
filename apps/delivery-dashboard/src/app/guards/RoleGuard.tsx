import { Navigate, Outlet, useMatches } from 'react-router';
import { useUser } from '../../entities/user';
import type { Role } from '../../entities/user/roles.enum';

type RouteHandle = {
  roles: Role[]
}

export function RoleGuard () {
  const { user } = useUser()
  const matches = useMatches()
  const hasRole = matches[4].handle as RouteHandle

  if (!hasRole.roles.includes(user.roles)) {
    return <Navigate to="/403" replace />
  }

  return <Outlet />
}