type Props = {
  title: string,
  subtitle: string
}

export const HeaderGroup = ({ title, subtitle }: Props) => {
  return (
    <div>
      <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-on-surface">{title}</h1>
      <p className="font-body-md text-body-md text-on-surface-variant mt-1">{subtitle}</p>
    </div>
  )
} 