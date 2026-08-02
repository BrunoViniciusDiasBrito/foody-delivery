import type { OrderStatus } from '../type/order-status.type'

export const useOrder = () => {
  const STATUS_COLOR = {
    "RECEBIDO": "green",
    "EM_PREPARO": "orange",
    "SAIU_PARA_ENTREGA": "orange",
    "ENTREGUE": "blue",
    "CANCELADO": "red",
    "PRONTO": "green"
  }

  const statusCheck = (status: OrderStatus) => {
    return STATUS_COLOR[status] || ''
  }

  return {
    statusCheck
  }
}