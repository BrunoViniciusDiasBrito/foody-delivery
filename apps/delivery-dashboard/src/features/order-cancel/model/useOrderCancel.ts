import { useUpdateOrderStatus } from '@/entities/order/api/orderQueries'
import { toast } from 'react-toastify';

export const useOrderCancel = () => {
  const updateStatus = useUpdateOrderStatus()
  const cancelHandler = (id: string | undefined) => {
    if (id === undefined) return
    try {
      updateStatus.mutateAsync({ id, status: "CANCELADO" })
      toast('Pedido cancelado!', {
        type: 'success'
      })
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast("Problemade conexão com o servidor! Pedio não  foi cancelado.", {
        type: 'error'
      })
    }
  }

  return {
    cancelHandler
  }
}