import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export const OrderCard = ({ children }: Props) => {
  return (
    <div className="bg-surface rounded-xl shadow-sm border border-surface-variant overflow-hidden">
      {children}
    </div>
  )
}