import { ORDER_PATH } from '@/app/routes/constants/private/paths'
import { statusCheck, type OrderStatus } from '@/entities/order'
import { NavLink } from 'react-router'

type Props = {
  orderId: string | undefined,
  status: OrderStatus,
}

export const OrderDetailToolbar = ({ orderId, status }: Props) => {
  return (
    <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-30 shadow-sm border-b border-surface-container-high">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <div className="flex items-center gap-4">
          <NavLink to={ORDER_PATH} className="p-2 -ml-2 rounded-full hoveAr:bg-surface-container-high transition-colors text-on-surface flex items-center justify-center">
            <span className="material-symbols-outlined">arrow_back</span>
          </NavLink>
          <div>
            <h2 className="text-headline-md font-headline-md font-bold text-on-surface">Detalhes do Pedido</h2>
            <p className="text-label-md font-label-md text-secondary">#{orderId}</p>
          </div>
        </div>
        <div className="hidden md:flex gap-2">
          <span className="px-3 py-1 bg-tertiary-container/20 text-tertiary font-label-sm text-label-sm rounded-full flex items-center gap-1">
            {status === "ENTREGUE" ? <span className="material-symbols-outlined text-[16px]">check</span> : <span className="material-symbols-outlined text-[16px]">sync</span>}
            {statusCheck(status)}
          </span>
        </div>
      </div>
    </header>
  )
}