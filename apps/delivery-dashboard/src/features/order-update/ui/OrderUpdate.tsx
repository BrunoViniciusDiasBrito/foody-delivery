import type { OrderStatus } from '@/entities/order'
import { useOrderUpdate } from '../model/useOrderUpdate'

type Props = {
  orderStatus: OrderStatus,
  id: string | undefined
}

export const OrderUpdate = ({ orderStatus, id }: Props) => {
  const { active, activeHandler } = useOrderUpdate(orderStatus)

  return (
    <section className="bg-surface rounded-xl shadow-sm border border-surface-variant p-6">
      <h3 className="text-headline-md font-headline-md mb-4 text-on-surface">Atualizar Status</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <button onClick={() => activeHandler("PENDENTE", id)} className={active === "PENDENTE" ? "flex flex-col items-center justify-center gap-2 p-4 rounded-lg border-2 border-tertiary bg-tertiary-container/10 text-tertiary shadow-[0_4px_12px_rgba(52,151,247,0.15)] transform scale-[1.02] transition-all" : "flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-surface-variant bg-surface hover:bg-surface-container-low transition-colors text-secondary hover:text-on-surface"}>
          <span className="material-symbols-outlined">pending_actions</span>
          <span className="text-label-sm font-label-sm">Pendente</span>
        </button>
        <button onClick={() => activeHandler("EM_PREPARO", id)} className={active === "EM_PREPARO" ? "flex flex-col items-center justify-center gap-2 p-4 rounded-lg border-2 border-tertiary bg-tertiary-container/10 text-tertiary shadow-[0_4px_12px_rgba(52,151,247,0.15)] transform scale-[1.02] transition-all" : "flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-surface-variant bg-surface hover:bg-surface-container-low transition-colors text-secondary hover:text-on-surface"}>
          <span className="material-symbols-outlined icon-fill">sync</span>
          <span className="text-label-sm font-label-sm font-bold">Em Preparo</span>
        </button>
        <button onClick={() => activeHandler("PRONTO", id)} className={active === "PRONTO" ? "flex flex-col items-center justify-center gap-2 p-4 rounded-lg border-2 border-tertiary bg-tertiary-container/10 text-tertiary shadow-[0_4px_12px_rgba(52,151,247,0.15)] transform scale-[1.02] transition-all" : "flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-surface-variant bg-surface hover:bg-surface-container-low transition-colors text-secondary hover:text-on-surface"}>
          <span className="material-symbols-outlined">inventory_2</span>
          <span className="text-label-sm font-label-sm">Pronto</span>
        </button>
        <button onClick={() => activeHandler("ENTREGUE", id)} className={active === "ENTREGUE" ? "flex flex-col items-center justify-center gap-2 p-4 rounded-lg border-2 border-success bg-emerald-300-container/10 text-success shadow-[0_4px_12px_rgba(52, 247, 133, 0.15)] transform scale-[1.02] transition-all" : "flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-surface-variant bg-surface hover:bg-surface-container-low transition-colors text-secondary hover:text-on-surface"}>
          <span className="material-symbols-outlined">check_circle</span>
          <span className="text-label-sm font-label-sm">Entregue</span>
        </button>
      </div>
    </section>
  )
}