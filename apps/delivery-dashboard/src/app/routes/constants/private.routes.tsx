import { PrivateLayout } from '../../layouts'
import { DashboardPage } from '../../../pages'
import type { RouteObject } from 'react-router'
import { PrivateGuard } from '../../guards/PrivateGuard'
import { RoleGuard } from '../../guards/RoleGuard'
import { Roles } from '../../../entities/user'

export const PRIVATE: RouteObject[] = [
  {
    Component: PrivateGuard,
    children: [
      {
        Component: RoleGuard,
        children: [
          {
            Component: PrivateLayout,
            children: [
              {
                path: '/Painel-de-controle',
                Component: DashboardPage,
                index: true,
                handle: {
                  roles: [Roles.ADMIN]
                }
              }
            ]
          }
        ]
      }
    ]
  }
]