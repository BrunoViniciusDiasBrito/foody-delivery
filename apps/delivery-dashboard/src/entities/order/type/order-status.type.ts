export const Status = {
  "ENTREGUE": "ENTREGUE",
  "CANCELADO": "CANCELADO",
  "SAIU_PARA_ENTREGA": "SAIU_PARA_ENTREGA",
  "PRONTO": "PRONTO",
  "EM_PREPARO": "EM_PREPARO",
  "RECEBIDO": "RECEBIDO",
  "PENDENTE": "PENDENTE",
  "CRIADO": "CRIADO"
} as const

export type OrderStatus = (typeof Status)[keyof typeof Status]