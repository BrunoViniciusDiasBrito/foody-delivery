import { NavLink } from 'react-router'
import { Avatar } from '../../../shared/ui/Avtatar'
import type { Order } from '../type/order.type'
import { ORDER_PATH } from '@/app/routes/constants/private/paths'
import { statusCheck } from '../lib/statusCheck'
import { nameTransform } from '@/shared/lib/name-transform'
import { timeFormat } from '@/shared/lib/time-format'

type Props = {
  order: Order
}

export const OrderListItem = ({ order }: Props) => {

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 items-center hover:bg-surface-container-low transition-colors duration-200">
      <div className="col-span-1 md:col-span-2 flex justify-between md:block">
        <span className="md:hidden font-label-sm text-label-sm text-on-surface-variant">Pedido:</span>
        <span className="font-body-md text-body-md font-medium text-on-surface">#{order.orderNumber}</span>
      </div>
      <div className="col-span-1 md:col-span-3 flex justify-between md:block">
        <span className="md:hidden font-label-sm text-label-sm text-on-surface-variant">Cliente:</span>
        <div className="flex items-center gap-2">
          <Avatar acronym={nameTransform(order.client.name)} />
          <span className="font-body-md text-body-md text-on-surface">{order.client?.name}</span>
        </div>
      </div>
      <div className="col-span-1 md:col-span-3 flex justify-between md:block">
        <span className="md:hidden font-label-sm text-label-sm text-on-surface-variant">Status:</span>
        {
          statusCheck(order.status) === 'Em preparo' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800 border border-orange-200">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
              {statusCheck(order.status)}
            </span>

          )
        }
        {
          statusCheck(order.status) === 'Pronto' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">
              {statusCheck(order.status)}
            </span>

          )
        }
        {
          statusCheck(order.status) === 'Pendente' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">
              {statusCheck(order.status)}
            </span>

          )
        }

        {
          statusCheck(order.status) === 'Entregue' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 border border-green-200">
              {statusCheck(order.status)}
            </span>
          )
        }

        {
          statusCheck(order.status) === 'Criado' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 border border-green-200">
              {statusCheck(order.status)}
            </span>
          )
        }

        {
          statusCheck(order.status) === 'Recebido' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 border border-green-200">
              {statusCheck(order.status)}
            </span>
          )
        }

        {
          statusCheck(order.status) === 'Saiu para entrega' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200">
              {statusCheck(order.status)}
            </span>
          )
        }

        {
          statusCheck(order.status) === 'Cancelado' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800 border border-red-200">
              {statusCheck(order.status)}
            </span>
          )
        }
      </div>
      <div className="col-span-1 md:col-span-2 flex justify-between md:block">
        <span className="md:hidden font-label-sm text-label-sm text-on-surface-variant">Criado:</span>
        <span className="font-body-md text-body-md text-on-surface-variant">{timeFormat(order.createdAt)}</span>
      </div>
      <div className="col-span-1 md:col-span-2 flex justify-end mt-2 md:mt-0">
        <NavLink to={ORDER_PATH + '/Pedido/' + order.orderNumber} className="w-full md:w-auto px-4 py-2 bg-transparent border border-secondary text-secondary rounded-lg font-label-md text-label-md hover:bg-surface-container-high transition-colors">
          Ver Detalhes
        </NavLink>
      </div>
    </div>
  )
}