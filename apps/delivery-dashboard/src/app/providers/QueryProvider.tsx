import { queryClient } from '@/shared/lib/query-client'
import { QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export const QueryProvider = ({ children }: Props) => (<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>)