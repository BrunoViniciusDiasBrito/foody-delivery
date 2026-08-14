import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export const SidebarNavigation = ({ children }: Props) => {
  return (
    <div className="flex flex-col gap-2 flex-1">
      {children}
    </div>
  )
}