import { OrderHistoryTrackItem, type Order } from '@/entities/order'
import { DATE_NOW, timeCount } from '@/shared/lib/time-count'

type Props = {
  order: Order | undefined
}

export const OrderHistoryTrack = ({ order }: Props) => {
  const STATUS_TRACKER_PARSER = {
    "ENTREGUE": "O Pedido recebido pelo CLIENTE.",
    "CANCELADO": "O pedido foi cancelado",
    "SAIU_PARA_ENTREGA": "Veículo em trânsito para coleta.",
    "PRONTO": "O Pedido está Pronto",
    "EM_PREPARO": "Pedido está sendo preparado.",
    "RECEBIDO": "Pedido faturado no sistema.",
    "PENDENTE": "Aguardando pagamento",
    "CRIADO": "Cliente finalizou a solicitação.",
  }

  if (!order) {
    return <div>Não existe order</div>
  }

  return (
    <section className="bg-surface rounded-xl shadow-sm border border-surface-variant p-6 flex-1 max-h-[calc(100vh-294px)] overflow-y-auto scrollbar-thin [scrollbar-color:var(--color-primary)_transparent]">
      <h3 className="text-headline-md font-headline-md mb-6 text-on-surface">Histórico</h3>
      <div className="relative">
        <div className="absolute left-3.75 top-2 bottom-2 w-0.5 bg-surface-container-high"></div>
        <ul className="flex flex-col gap-6 relative z-10">
          <OrderHistoryTrackItem current={true} status={order.status} statusDescription={STATUS_TRACKER_PARSER[order.status]} time={timeCount(DATE_NOW)} />
          {/* {order?.status?.previous?.map(prevStatus => <OrderHistoryTrackItem current={false} status={prevStatus} statusDescription={STATUS_TRACKER_PARSER[prevStatus]} key={prevStatus} />)} */}
        </ul>
      </div>
    </section>
  )
}