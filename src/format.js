export const money = (n) => new Intl.NumberFormat('uk-UA').format(n) + ' ₴'

export function daysLeft(deadline) {
  const ms = new Date(deadline) - new Date()
  return Math.max(0, Math.ceil(ms / 86400000))
}

export function pluralDays(n) {
  const m10 = n % 10, m100 = n % 100
  if (m10 === 1 && m100 !== 11) return 'день'
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'дні'
  return 'днів'
}
