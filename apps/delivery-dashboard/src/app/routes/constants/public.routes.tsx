import type { RouteObject } from 'react-router'
import { PublicLayout } from '../../layouts'
import { PublicGuard } from '../../guards/PublicGuard'

export const PUBLIC: RouteObject[] = [
  {
    Component: PublicGuard,
    children: [
      {
        Component: PublicLayout,
        children: [

        ]
      }
    ]
  }
]