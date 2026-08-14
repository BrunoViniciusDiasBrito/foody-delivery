import { NavLink } from 'react-router'

type Props = {
  alt: string,
  slug: string,
  path: string
}

const inactive = "flex items-center gap-3 px-4 py-3 text-secondary hover:bg-surface-container-high hover:text-on-surface transition-colors rounded-lg"
const active = "flex items-center gap-3 px-4 py-3 text-primary bg-primary-fixed-dim/20 rounded-lg font-bold scale-95 transition-transform duration-150"

export const SidebarItem = ({ slug, alt, path }: Props) => {
  // console.log(path.split('/'))
  return (
    <NavLink
      className={({ isActive }) => isActive ? active : inactive}
      to={path}
      end
    >
      <span className="material-symbols-outlined">{alt}</span>
      <span className="text-label-md font-label-md">{slug}</span>
    </NavLink>
  )
}