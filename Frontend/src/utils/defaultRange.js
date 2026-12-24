// src/utils/defaultRange.js
//
// Default date filters, relative to today, so no page opens on a fixed period.

const pad = n => String(n).padStart(2, '0')
const day = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const today = () => day(new Date())

/** The last `days` days including today, as datetime-local strings. */
export function lastDays(days = 7) {
  const from = new Date()
  from.setDate(from.getDate() - (days - 1))
  return { from: `${day(from)}T00:00`, to: `${today()}T23:59` }
}
