type Props = {
  status: string,
  quantity: number
}

export const StatsCard = ({ status, quantity }: Props) => {
  return (
    <div className="bg-surface rounded-xl p-4 shadow-sm border border-surface-variant min-w-30">
      <p className="font-label-sm text-label-sm text-on-surface-variant">{status}</p>
      <p className="font-headline-md text-headline-md font-bold text-tertiary-container mt-1">{quantity}</p>
    </div>
  )
}