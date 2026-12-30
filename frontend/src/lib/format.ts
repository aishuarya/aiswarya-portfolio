const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** '2026-12-12T…' becomes '12 Dec 2026', the same in every browser and at build time. */
export function formatDate(iso: string) {
  const [year, month, day] = iso.slice(0, 10).split('-').map(Number)
  return `${day} ${months[month - 1]} ${year}`
}
