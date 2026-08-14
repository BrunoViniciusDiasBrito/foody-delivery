export const OrderSearch = () => {
  return (
    <div className="hidden md:flex relative w-64">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
      <input className="w-full pl-10 pr-4 py-2 rounded-full border border-surface-variant bg-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-body-md text-body-md text-on-surface" placeholder="Buscar pedidos..." type="text" />
    </div>
  )
}