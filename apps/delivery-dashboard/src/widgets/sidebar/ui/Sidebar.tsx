import { SidebarFooter } from './SidebarFooter'
import { SidebarHeader } from './SidebarHeader'
import { SidebarItem } from './SidebarItem'
import { SidebarNavigation } from './SidebarNavigation'
import { useAuthStore } from '@/features/auth/model/auth.store'

export const Sidebar = () => {
  const { user, logout } = useAuthStore()

  return (
    <nav className="bg-surface shadow-sm h-screen w-64 fixed left-0 top-0 hidden md:flex flex-col z-40 border-r border-surface-container-high">
      <div className="flex flex-col h-full py-6 px-4 gap-4">
        <SidebarHeader />
        <SidebarNavigation>
          <SidebarItem slug='All orders' alt='list_alt' path='/Painel-de-controle' />
          <SidebarItem slug='New Order' alt='add_box' path='/Painel-de-controle/Novo-pedido' />
        </SidebarNavigation>
        <SidebarFooter user={user} logoutHandler={logout} />
      </div>
    </nav>
  )
}