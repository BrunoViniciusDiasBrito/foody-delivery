import type { OrderStatus } from './order-status.type'

export type Order = {
  orderNumber: string,
  acronym: string,
  status: OrderStatus,
  time: string,
  name: string
}