export const Status = {
  "RECEBIDO": "RECEBIDO",
  "EM_PREPARO": "EM_PREPARO",
  "SAIU_PARA_ENTREGA": "SAIU_PARA_ENTREGA",
  "ENTREGUE": "ENTREGUE",
  "CANCELADO": "CANCELADO",
  "PRONTO": "PRONTO"
} as const

export type OrderStatus = (typeof Status)[keyof typeof Status]