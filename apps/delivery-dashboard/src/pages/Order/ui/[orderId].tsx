import { OrderDetailToolbar } from '@/widgets/order-detail-toolbar/ui/OrderDetailToolbar'
import { OrderUpdate } from '@/features/order-update/ui/OrderUpdate'
import { OrderCancel } from '@/features/order-cancel/ui/OrderCancel'
import { PrintReceipt } from '@/features/print-receipt/ui/PrintReceipt'
import { OrderHistoryTrack } from '@/widgets/order-history-track/ui/OrderHistoryTrack'
import { OrderDescription } from '@/widgets/order-description/ui/OrderDescription'
import { useParams } from 'react-router'
import { Container } from '@/shared/ui'
import { useOrder } from '@/entities/order/api/orderQueries'

export const OrderDetails = () => {
  const { orderId } = useParams()
  const { data: order } = useOrder(orderId)

  if (!order) {
    return <></>
  }

  return (
    <Container>
      <OrderDetailToolbar orderId={orderId} status={order?.status} />

      <div className="p-margin-mobile md:p-margin-desktop max-w-container-max mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          <div className="lg:col-span-8 flex flex-col gap-gutter">
            <OrderUpdate orderStatus={order?.status} id={order.orderNumber} />
            <OrderDescription order={order} />
          </div>

          <div className="lg:col-span-4 flex flex-col gap-gutter">
            <section className="flex flex-col gap-3" id='order-actions'>
              {order?.status === "ENTREGUE" && <PrintReceipt orderId={orderId} />}
              <OrderCancel status={order?.status} orderId={orderId} />
            </section>

            <OrderHistoryTrack order={order} />
          </div>
        </div>
      </div>
    </Container >

  )
}