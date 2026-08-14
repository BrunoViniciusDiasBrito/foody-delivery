import { PrivateLayout } from '@/app/layouts'
import { OrderPage, NewOrderPage } from '@/pages'
import type { RouteObject } from 'react-router'
import { PrivateGuard } from '@/app/guards/PrivateGuard'
import { RoleGuard } from '@/app/guards/RoleGuard'
import { Roles } from '@/entities/user'
import { ORDER_PATH } from './paths'
import { OrderDetails } from '@/pages/Order/ui/[orderId]'
import { TransitionLayout } from '@/app/layouts/TransitionLayout'

export const PRIVATE: RouteObject[] = [
  {
    Component: TransitionLayout,
    children: [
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
                    path: ORDER_PATH,
                    Component: OrderPage,
                    index: true,
                    handle: {
                      roles: [Roles.ADMIN, Roles.MANAGER]
                    }
                  },
                  {
                    path: ORDER_PATH + '/Pedido/:orderId',
                    handle: {
                      roles: [Roles.ADMIN, Roles.MANAGER]
                    },
                    Component: OrderDetails
                  },
                  {
                    path: ORDER_PATH + '/Novo-Pedido',
                    handle: {
                      roles: [Roles.ADMIN, Roles.MANAGER]
                    },
                    Component: NewOrderPage
                  },
                ]
              }
            ]
          }
        ]
      }
    ]
  }
]