import type { User } from '@/entities/user'
import { nameTransform } from '@/shared/lib/name-transform'
import { Avatar } from '@/shared/ui'

type Props = {
  user: Omit<User, "token"> | null,
  logoutHandler: () => void
}

export const SidebarFooter = ({ user, logoutHandler }: Props) => {
  return (
    <div className="mt-auto pt-4 border-t border-surface-container-high">
      <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-surface-container-lowest transition-colors cursor-pointer">
        <Avatar acronym={nameTransform(user?.name)} />
        <div>
          <p className="text-label-md font-label-md text-on-surface">{user?.name}</p>
          <p className="text-label-sm font-label-sm text-secondary">{user?.role}</p>
        </div>
      </div>
      <button onClick={logoutHandler} className='mt-2 cursor-pointer tpx-6 py-3 rounded-lg border border-outline bg-transparent text-secondary font-label-md text-label-md hover:bg-error hover:text-white bg:border-error transition-colors w-full uppercase'>Sair</button>
    </div>
  )
}