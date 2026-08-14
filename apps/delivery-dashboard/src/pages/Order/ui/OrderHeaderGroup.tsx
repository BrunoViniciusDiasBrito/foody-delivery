import type { ReactNode } from 'react'
import React from 'react'
import { OrderStats } from '@/widgets/order-stats'
import { OrderList } from '@/widgets/order-list/ui/OrderList'
import { HeaderGroup } from '@/shared/ui'

type Props = {
  children: ReactNode
}

export const OrderHeaderGroup = ({ children }: Props) => {
  const childrenArray = React.Children.toArray(children);

  const stats = childrenArray.find(
    (child): child is React.ReactElement =>
      React.isValidElement(child) && child.type === OrderStats
  );

  const list = childrenArray.find(
    (child): child is React.ReactElement =>
      React.isValidElement(child) && child.type === OrderList
  );
  return (
    <div className="p-margin-mobile md:p-margin-desktop max-w-container-max mx-auto w-full flex-1 flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <HeaderGroup title='Painel Geral' subtitle='Acompanhamento de entregas em tempo real.' />
        {stats}
      </div>
      {list}
    </div>
  )
}