import type { OrderStatus } from '@/entities/order';
import { useOrderCancel } from '../model/useOrderCancel';


type Props = {
  status: OrderStatus,
  orderId: string | undefined
}

export const OrderCancel = ({ status, orderId }: Props) => {
  const { cancelHandler } = useOrderCancel()
  return (
    <button disabled={status === "ENTREGUE" || status === "CANCELADO" ? true : false} onClick={() => cancelHandler(orderId)} className={status === "ENTREGUE" || status === "CANCELADO" ? "w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg border font-label-md text-label-md border-outline bg-transparent text-gray-600" : "w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-outline bg-transparent text-error hover:bg-error-container/50 transition-colors font-label-md text-label-md"}>
      <span className="material-symbols-outlined">cancel</span>
      Cancelar Pedido
    </button>
  )
}