import type { Order } from '@/entities/order'
import { StatsCard } from './StatsCard'

type Props = {
  orders: Order[]
}

export const OrderStats = ({ orders }: Props) => {
  const ordersReady = orders.filter(order => order.status === "PRONTO").length
  const orderDelivered = orders.filter(order => order.status === "ENTREGUE").length
  const inProgressOrder = orders.filter(order => order.status !== "ENTREGUE" && order.status !== "PRONTO").length
  return (
    <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
      <StatsCard status="Em Progresso" quantity={inProgressOrder} />
      <StatsCard status="Pronto" quantity={ordersReady} />
      <StatsCard status="Entregue" quantity={orderDelivered} />
    </div>
  )
}