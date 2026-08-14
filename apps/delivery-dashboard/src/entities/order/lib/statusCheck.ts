import type { OrderStatus } from '../type/order-status.type'

const STATUS_PARSER = {
  "ENTREGUE": "Entregue",
  "CANCELADO": "Cancelado",
  "SAIU_PARA_ENTREGA": "Saiu para entrega",
  "PRONTO": "Pronto",
  "EM_PREPARO": "Em preparo",
  "RECEBIDO": "Recebido",
  "PENDENTE": "Pendente",
  "CRIADO": "Criado"
}

export const statusCheck = (status: OrderStatus) => {
  return STATUS_PARSER[status] || ''
}