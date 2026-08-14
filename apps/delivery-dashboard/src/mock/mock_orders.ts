import type { Order } from '@/entities/order';

export const orders: Order[] = [
  {
    clientId: "AX-001",
    orderNumber: "ORD-0012",
    status: {
      current: "EM_PREPARO",
      previous: ["RECEBIDO", "PENDENTE", "CRIADO"]
    },
    time: "14:30",
  },
  {
    clientId: "AX-002",
    orderNumber: "ORD-0011",
    status: {
      current: "ENTREGUE",
      previous: ["SAIU_PARA_ENTREGA", "PRONTO", "EM_PREPARO", "RECEBIDO", "PENDENTE", "CRIADO"]
    },
    time: "12:15",
  },
  {
    clientId: "AX-003",
    orderNumber: "ORD-0013",
    status: {
      current: "PRONTO",
      previous: ["EM_PREPARO", "RECEBIDO", "PENDENTE", "CRIADO"]
    },
    time: "15:00",
  }
]