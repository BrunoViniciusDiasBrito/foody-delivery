import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'

export const TransitionLayout = () => {
  const [isLoading, setIsloading] = useState(true)
  const { pathname } = useLocation()

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsloading(true)

    const timer = setTimeout(() => {
      setIsloading(false)
    }, 600)

    return () => clearTimeout(timer)
  }, [pathname])

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center animate-pulse flex-col">
        <div className="mb-2 px-2 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
            <span className="material-symbols-outlined icon-fill">local_shipping</span>
          </div>
          <div>
            <h1 className="text-headline-md font-headline-md font-bold text-primary">Foody Delivery</h1>
            <p className="text-label-sm font-label-sm text-on-surface-variant">Logistics Management</p>
          </div>
        </div>
        <p className="font-semibold text-secondary text-sm animate-pulse">
          <span className="material-symbols-outlined animate-spin">
            progress_activity
          </span>
        </p>
      </div>
    )
  }

  return <Outlet />
}