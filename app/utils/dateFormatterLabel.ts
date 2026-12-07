export const dateFormatterLabel = (date: string | any) =>
  new Date(date).toLocaleDateString('id-ID', {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  })
