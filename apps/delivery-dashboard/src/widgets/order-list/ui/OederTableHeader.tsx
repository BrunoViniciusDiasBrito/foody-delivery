export const OrderTableHeader = () => {
  return (
    <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-surface border-b border-surface-variant font-label-md text-label-md text-on-surface-variant">
      <div className="col-span-2">Pedido #</div>
      <div className="col-span-3">Cliente</div>
      <div className="col-span-3">Status</div>
      <div className="col-span-2">Tempo</div>
      <div className="col-span-2 text-right">Ação</div>
    </div>
  )
}