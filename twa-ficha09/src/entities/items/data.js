import { notFound } from '../../errors.js'

export function search(items, q) {
  const term = q.toLowerCase()
  return items.filter(
    (i) =>
      i.name.toLowerCase().includes(term) ||
      (i.category && i.category.toLowerCase().includes(term)) ||
      (i.tags && i.tags.some((t) => t.toLowerCase().includes(term)))
  )
}

export function findItem(items, rawId) {
  const id = Number(rawId)
  const item = items.find((i) => i.id === id)
  if (!item) throw notFound(`item ${rawId} not found`)
  return item
}

export function findItemIndex(items, rawId) {
  const id = Number(rawId)
  const index = items.findIndex((i) => i.id === id)
  if (index === -1) throw notFound(`item ${rawId} not found`)
  return index
}