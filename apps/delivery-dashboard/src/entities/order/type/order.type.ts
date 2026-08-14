import type { Role } from '@/entities/user/roles.enum'
import type { OrderStatus } from './order-status.type'
import type { OrderItem } from './order-item'

export type Order = {
  id: number,
  orderNumber?: string,
  client: {
    id: number,
    clientCode: string,
    name: string,
    address: {
      street: string,
      number: number,
      neighborhood: string,
      city: string,
      state: string,
      country: string,
      zipCode: string | null
    }
  },
  user: {
    id: string,
    name: string,
    email: string,
    role: Role,
  },
  items: OrderItem[],
  status: OrderStatus,
  createdAt: string,
  updatedAt: string,
}