import type { OrderItem } from '@/entities/order';

export const orders_items: OrderItem[] = [
  {
    id: "I-001",
    orderId: "ORD-0012",
    items: [
      {
        name: "Hamburger São Pedro",
        size: "P",
        quanity: 2
      },
      {
        name: "Batata",
        size: "M",
        quanity: 2
      },
    ],
  },
  {
    id: "I-002",
    orderId: "ORD-0011",
    items: [
      {
        name: "Hamburguer São gerônimo",
        size: "M",
        quanity: 1
      },
      {
        name: "Coca cola",
        size: "M",
        quanity: 1
      },
    ],
  },
  {
    id: "I-001",
    orderId: "ORD-0013",
    items: [
      {
        name: "Caixa",
        size: "G",
        quanity: 3
      },
      {
        name: "Pacote",
        size: "P",
        quanity: 5
      },
      {
        name: "Pacote",
        size: "M",
        quanity: 2
      },
    ],
  }
]