import { NotificatinButton } from '../../../features/notifications'
import { OrderSearch } from '../../../features/order-search'

export const OrderToolbar = () => {
  return (
    <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-30 shadow-sm border-b border-surface-container-high">
      <div className="h-16 flex justify-between items-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="flex-1 flex justify-end items-center gap-4">
          <OrderSearch />
          <NotificatinButton />
        </div>
      </div>
    </header>
  )
}