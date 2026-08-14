import { useNotification } from '../model/useNotification'

export const NotificatinButton = () => {
  const { startNotification } = useNotification()
  // startNotification()
  return (
    <button className="relative p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors cursor-pointer active:scale-95">
      <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
      <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full animate-pulse"></span>
    </button>
  )
}