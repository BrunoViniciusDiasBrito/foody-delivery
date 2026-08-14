import { Navigate, type RouteObject } from 'react-router'
import { PublicLayout } from '@/app/layouts'
import { PublicGuard } from '@/app/guards/PublicGuard'
import { SignIn } from '@/pages'

export const PUBLIC: RouteObject[] = [
  {
    Component: PublicGuard,
    children: [
      {
        Component: PublicLayout,
        children: [
          {
            index: true,
            element: <Navigate to="/Entrar" replace />
          },
          {
            path: "Entrar",
            element: <SignIn />
          }
        ]
      }
    ]
  }
]