export const SidebarFooter = () => {
  return (
    <div className="mt-auto pt-4 border-t border-surface-container-high">
      <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-surface-container-lowest transition-colors cursor-pointer">
        <img alt="User profile photo" className="w-10 h-10 rounded-full object-cover bg-surface-variant" data-alt="A small, professional circular avatar portrait of a modern logistics manager against a neutral background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuev9845AWBnbqzx5hr7Xw3Pp_o_2bhQ2Iw7m6zA0u3WhtdCX6UyNq2UMTfTilE8M-iVRX0PV8JxoI2Q-VX6Z4TNayD4rQut8fMDjiAo-HRupKNex9_jNNE66jZJJzzSCklv01hMhue8vIy3j2DAjt-8sguqR7nFAL-7n374gVDHswcCs8GV9gmptQNUhV8PQj4OFC26eIUjpg0ay-KI2CaIBk1m9TBOJ0qCjdDsGn5DAasy-JAi29" />
        <div>
          <p className="text-label-md font-label-md text-on-surface">Admin User</p>
          <p className="text-label-sm font-label-sm text-secondary">Dispatcher</p>
        </div>
      </div>
    </div>
  )
}