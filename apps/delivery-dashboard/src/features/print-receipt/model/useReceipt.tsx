import { useApi } from '@/shared/hook/useApi'
import { getPrintReceipt } from '../api/print-receipt.api'
import { toast } from 'react-toastify';

export const useReceipt = (orderId: string | undefined) => {
  const apiCall = (orderId: string) => getPrintReceipt(orderId)
  const { execute, loading } = useApi(apiCall)

  const notify = async () => {
    if (orderId === undefined) return

    execute(orderId).then(() => {
      toast('Comprovante impresso!');
    }).catch(error => {
      toast(error.message, {
        type: "error"
      });
    })
  }


  return { notify, loading }
}