import type { Order } from '@/entities/order'

type Props = {
  order: Order | undefined
}

export const OrderDescription = ({ order }: Props) => {
  return (
    <section className="bg-surface rounded-xl shadow-sm border border-surface-variant overflow-hidden">
      <div className="p-6 border-b border-surface-variant">
        <h3 className="text-headline-md font-headline-md text-on-surface">Informações do Pedido</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-surface-variant">

        <div className="p-6 flex flex-col gap-6">
          <div>
            <p className="text-label-sm font-label-sm text-secondary mb-1">Cliente</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <span className="material-symbols-outlined">person</span>
              </div>
              <p className="text-body-md font-body-md font-medium text-on-surface">{order?.client.name}</p>
            </div>
          </div>
          <div>
            <p className="text-label-sm font-label-sm text-secondary mb-1">Endereço de Entrega</p>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-outline mt-0.5">location_on</span>
              <p className="text-body-md font-body-md text-on-surface">
                {order?.client.address.street}, {order?.client.address.number}<br />
                {order?.client.address.neighborhood}<br />
                {order?.client.address.city}, {order?.client.address.state} - {order?.client.address?.zipCode}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <p className="text-label-sm font-label-sm text-secondary mb-3">Itens do Pedido</p>
          <ul className="flex flex-col gap-3">
            {order?.items.map(item => {
              const itemName = item.name.substring(0, 15)
              return <li className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low border border-surface-container-high" key={item.id}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-surface-container-highest flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[18px]">package</span>
                  </div>
                  <span className="text-body-md font-body-md text-on-surface">{itemName.length < 15 ? itemName : itemName.concat('...')}</span>
                </div>
                <span className="text-label-md font-label-md font-bold text-on-surface">x{item.quantity} - {item.size}</span>
              </li>
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}