import type { OrderStatus } from '@/entities/order'
import { useUpdateOrderStatus } from '@/entities/order/api/orderQueries'
import { useState } from 'react'

export const useOrderUpdate = (status: OrderStatus | null) => {
  const [active, setActive] = useState<OrderStatus | null>(status)
  const updateStatus = useUpdateOrderStatus()

  const activeHandler = (value: OrderStatus, id: string | undefined) => {
    if (id === undefined) return
    if (status === null) return
    if (status === "ENTREGUE") {
      return
    }
    if (status === "CANCELADO") {
      return
    }

    try {
      setActive(value)
      // ação de api para alterar o status
      updateStatus.mutateAsync({ id, status: value })
    } catch (error) {
      console.log(error)
    }
  }

  return {
    activeHandler,
    active
  }
}