import { OrderStats } from '@/widgets/order-stats'
import { OrderList } from '@/widgets/order-list/ui/OrderList'
import { OrderToolbar } from '@/widgets/order-toolbar'
import { OrderHeaderGroup } from './OrderHeaderGroup'
import { Container, Pagination } from '@/shared/ui'
import { useOrders } from '@/entities/order/api/orderQueries'
import { useTablePagination } from '../model/tableHomePagination.store'

export const OrderPage = () => {
  const {
    data: orders = []
  } = useOrders()

  const { itemsPerPage, currentPage } = useTablePagination()
  const pages = Math.round(orders.length / itemsPerPage)

  const dataPaginated = (itemsPerPage = 5, page: number) => {
    const start = itemsPerPage * page
    const end = start + itemsPerPage

    const newOrder = orders.slice(start, end)

    return newOrder
  }

  return (
    <Container>
      <OrderToolbar />
      <OrderHeaderGroup>
        <OrderStats orders={orders} />
        <OrderList orders={dataPaginated(itemsPerPage, currentPage)} />
      </OrderHeaderGroup>
      <Pagination itemsPerPage={itemsPerPage} pages={pages} totalItems={orders.length} />
    </Container >
  )
}