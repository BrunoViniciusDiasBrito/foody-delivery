export const nameTransform = (name: string | undefined) => {
  if (name === undefined) return ""
  let acronym: string;

  if (name?.split(' ').length < 2) {
    acronym = name.split(" ")[0][0]
    return acronym
  }

  const firstLetter = name?.split(' ')[0][0]
  const secondLetter = name?.split(' ')[1][0]
  acronym = (firstLetter ? firstLetter : '') + (secondLetter ? secondLetter : '')

  return acronym
}