import { OrderStats } from '@/widgets/order-stats'
import { OrderList } from '@/widgets/order-list/ui/OrderList'
import { OrderToolbar } from '@/widgets/order-toolbar'
import { OrderHeaderGroup } from './OrderHeaderGroup'
import { Container, Pagination } from '@/shared/ui'
import { useOrders } from '@/entities/order/api/orderQueries'

export const OrderPage = () => {
  const {
    data: orders = []
  } = useOrders()
  return (
    <Container>
      <OrderToolbar />
      <OrderHeaderGroup>
        <OrderStats orders={orders} />
        <OrderList orders={orders} />
      </OrderHeaderGroup>
      <Pagination itemsPerPage={3} pages={2} totalItems={orders.length} />
    </Container >
  )
}