export const toggleItem = <T>(list: T[], item: T) => {
  const i = list.indexOf(item)
  if (i > -1) list.splice(i, 1)
  else list.push(item)
}