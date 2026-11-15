export function search(items, q = '') {
  const s = String(q).trim().toLowerCase()
  if (!s) return items
  return items.filter(
    (i) =>
      i.name.toLowerCase().includes(s) ||
      i.category?.toLowerCase().includes(s) ||
      i.tags?.some((t) => t.toLowerCase().includes(s))
  )
}