type Props = {
  acronym: string | undefined
}

export const Avatar = ({ acronym }: Props) => {
  return (
    <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-label-sm text-label-sm">{acronym}</div>
  )
}