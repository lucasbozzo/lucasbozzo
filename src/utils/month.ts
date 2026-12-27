/** A calendar month, such as `2025-08`. */
export type Month = `${number}-${number}`

export function getYear(month: Month) {
  return month.slice(0, 4)
}
