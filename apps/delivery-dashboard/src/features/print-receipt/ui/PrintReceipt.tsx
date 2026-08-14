import { useReceipt } from '../model/useReceipt';

type Props = {
  orderId: string | undefined
}

export const PrintReceipt = ({ orderId }: Props) => {
  const { notify, loading } = useReceipt(orderId)
  return (
    <button onClick={() => notify()} disabled={loading} className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-[0_4px_16px_rgba(255,90,95,0.2)] hover:bg-on-primary-fixed hover:shadow-lg transition-all active:scale-[0.98]">
      <span className={loading ? "material-symbols-outlined animate-spin" : "material-symbols-outlined"}>{loading ? "progress_activity" : "print"}</span>
      Imprimir Comprovante
    </button>
  )
}