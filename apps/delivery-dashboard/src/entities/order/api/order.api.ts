import { orders, orders as ordersMock } from '@/mock/mock_orders'
import { orders_items } from '@/mock/mock_orders_items'
import { api } from '@/shared/api'
import type { Order } from '../type/order.type'

export const orderAPI = {
  async findAll (): Promise<Order[]> {
    const response = await api.get<Order[]>("/orders")

    return response.data
  },
  async findById (id: string): Promise<Order> {
    const response = await api.get<Order>("/orders/" + id)

    return response.data
  },
  async create (data: unknown): Promise<Order> {
    const response = await api.post<Order>("/orders", data);

    return response.data;
  },
  async updateStatus (id: string, status: string): Promise<Order> {
    const response = await api.patch<Order>(`/orders/${id}/status`, { status })

    return response.data;
  }
}

export const getOrders = () => {
  const orders = ordersMock

  return {
    orders
  }
}

export const getOrderByOrderNumber = (orderNumber: string | undefined) => {
  return {
    order: orders.find(order => order.orderNumber === orderNumber)
  }
}

export const getOrderItems = (orderId: string | undefined) => {
  const orderItems = orders_items.find(items => items.id === orderId)

  return {
    orderItems
  }
}