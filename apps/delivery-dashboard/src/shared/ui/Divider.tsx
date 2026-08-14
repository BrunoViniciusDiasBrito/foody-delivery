type Props = {
  text: string | undefined
}

export const Divider = ({ text }: Props) => {
  return (
    <div className="relative flex py-4 items-center mb-6">
      <div className="flex-grow border-t border-surface-variant"></div>
      <span className="flex-shrink-0 mx-4 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{text}</span>
      <div className="flex-grow border-t border-surface-variant"></div>
    </div>
  )
}