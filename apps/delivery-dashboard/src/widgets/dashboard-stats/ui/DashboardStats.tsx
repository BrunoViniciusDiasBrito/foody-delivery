import { StatsCard } from './StatsCard'

export const DashboardStats = () => {
  return (
    <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
      <StatsCard status="Em Progresso" quantity={24} />
      <StatsCard status="Pronto" quantity={12} />
    </div>
  )
}