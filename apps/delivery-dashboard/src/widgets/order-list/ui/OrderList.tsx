import { OrderListItem, type Order } from '@/entities/order'
import { OrderTableHeader } from './OederTableHeader'
import { OrderCard } from './OrderCard'

type Props = {
  orders: Order[]
}

export const OrderList = ({ orders }: Props) => {
  return (
    <OrderCard>
      <OrderTableHeader />
      <div className="flex flex-col divide-y divide-surface-variant">
        {orders.map((order) => {
          return <OrderListItem
            key={order.orderNumber}
            order={order}
          />
        })}
      </div>
    </OrderCard>
  )
}