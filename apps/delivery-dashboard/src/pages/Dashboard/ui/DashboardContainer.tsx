import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export const DashboardContainer = ({ children }: Props) => (
  <main className="flex-1 flex flex-col h-screen overflow-y-auto w-full md:ml-64 relative bg-background">
    {children}
  </main>
)