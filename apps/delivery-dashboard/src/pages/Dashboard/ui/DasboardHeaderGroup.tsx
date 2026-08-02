import type { ReactNode } from 'react'
import React from 'react'
import { DashboardHeader } from '../../../widgets/dashboard-header'
import { DashboardStats } from '../../../widgets/dashboard-stats'
import { OrderList } from '../../../widgets/order-list/ui/OrderList'

type Props = {
  children: ReactNode
}

export const DashboardHeaderGroup = ({ children }: Props) => {
  const childrenArray = React.Children.toArray(children);
  const headerGroup = childrenArray.find(
    (child): child is React.ReactElement =>
      React.isValidElement(child) && child.type === DashboardHeader
  );

  const stats = childrenArray.find(
    (child): child is React.ReactElement =>
      React.isValidElement(child) && child.type === DashboardStats
  );

  const list = childrenArray.find(
    (child): child is React.ReactElement =>
      React.isValidElement(child) && child.type === OrderList
  );
  return (
    <div className="p-margin-mobile md:p-margin-desktop max-w-container-max mx-auto w-full flex-1 flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {headerGroup}
        {stats}
      </div>
      {list}
    </div>
  )
}