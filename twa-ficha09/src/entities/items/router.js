import { Router } from 'express'
import { readFile } from 'node:fs/promises'
import { search, findItem, findItemIndex } from './data.js'
import { validate } from '../../validate.js'
import { itemSchema, itemPatchSchema } from './schema.js'

const router = Router()

const items = JSON.parse(
  await readFile(new URL('../../../data/items.json', import.meta.url), 'utf8')
)

router.get('/', (req, res) => {
  const { q } = req.query
  res.json(q ? search(items, q) : items)
})

router.get('/:id', (req, res) => {
  const item = findItem(items, req.params.id)
  res.json(item)
})

router.post('/', validate(itemSchema), (req, res) => {
  const id = Math.max(0, ...items.map((i) => i.id)) + 1
  const item = { ...req.body, id }
  items.push(item)
  res.status(201).json(item)
})

router.put('/:id', validate(itemSchema), (req, res) => {
  const i = findItemIndex(items, req.params.id)
  items[i] = { ...req.body, id: items[i].id }
  res.json(items[i])
})

router.patch('/:id', validate(itemPatchSchema), (req, res) => {
  const i = findItemIndex(items, req.params.id)
  items[i] = { ...items[i], ...req.body, id: items[i].id }
  res.json(items[i])
})

router.delete('/:id', (req, res) => {
  const i = findItemIndex(items, req.params.id)
  items.splice(i, 1)
  res.status(204).end()
})

export default router