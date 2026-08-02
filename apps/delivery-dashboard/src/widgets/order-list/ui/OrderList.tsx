import { OrderRow, type Order } from '../../../entities/order'
import { OrderTableHeader } from './OederTableHeader'
import { OrderCard } from './OrderCard'

export const OrderList = () => {
  const ordersMock: Order[] = [
    {
      orderNumber: "ORD-0012",
      acronym: "MS",
      status: "EM_PREPARO",
      time: "14:30",
      name: "Maria Silva"
    },
    {
      orderNumber: "ORD-0011",
      acronym: "JC",
      status: "ENTREGUE",
      time: "12:15",
      name: "João Costa"
    },
    {
      orderNumber: "ORD-0013",
      acronym: "AP",
      status: "PRONTO",
      time: "15:00",
      name: "Ana Pereira"
    }
  ]
  return (
    <OrderCard>
      <OrderTableHeader />
      <div className="flex flex-col divide-y divide-surface-variant">
        {ordersMock.map((order) => {
          return <OrderRow
            key={order.orderNumber}
            acronym={order.acronym}
            name={order.name}
            orderNumber={order.orderNumber}
            status={order.status}
            time={order.time}
          />
        })}
      </div>
    </OrderCard>
  )
}