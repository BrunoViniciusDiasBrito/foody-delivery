import { statusCheck, type Order, type OrderStatus } from "@/entities/order"
type Props = {
  statusDescription: string
  status: OrderStatus,
  current: boolean,
  time: string
} & Omit<Order, "status" | "clientId" | "createdAt" | "user" | "id" | "updatedAt" | "client" | "items">

export const OrderHistoryTrackItem = ({ status, statusDescription, current, time }: Props) => {
  return (
    <li className="flex gap-4 items-start">
      {current ? <div className="w-8 h-8 rounded-full bg-tertiary-container flex items-center justify-center border-4 border-surface shrink-0 z-10 shadow-sm">
        {status === "CANCELADO" ?
          <span className="rounded-full bg-primary material-symbols-outlined text-[14px] icon-fill text-on-primary">close</span> :
          status !== "ENTREGUE" ? <div className="w-2.5 h-2.5 rounded-full bg-tertiary animate-pulse"></div> : <span className="rounded-full bg-success material-symbols-outlined text-[14px] icon-fill text-on-primary">check</span>}

      </div> :
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center border-4 border-surface shrink-0 z-10 text-on-primary">
          <span className="material-symbols-outlined text-[14px] icon-fill">check</span>
        </div>}
      <div className="pt-1">
        <p className="text-label-md font-label-md font-bold text-on-surface">{statusCheck(status)}</p>
        <p className="text-label-sm font-label-sm text-secondary mt-0.5">{statusDescription}</p>
        {status === "CANCELADO" ? <></> : status !== "ENTREGUE" ? <p className="text-label-sm font-label-sm text-outline mt-1">Hoje, {time}</p> : <></>}
      </div>
    </li>
  )
}