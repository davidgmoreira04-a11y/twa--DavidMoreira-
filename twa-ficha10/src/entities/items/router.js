import { Router } from 'express'
import { validate } from '../../validate.js'
import { notFound } from '../../errors.js'
import { itemSchema, itemPatchSchema, listQuerySchema } from './schema.js'
import { Item } from './model.js'
import { Developer } from '../developers/model.js' // também regista o modelo para o populate

const router = Router()

const opts = { returnDocument: 'after', runValidators: true }

// Bónus B: o MongoDB não tem chaves estrangeiras — verificamos nós
const checkDeveloper = async (req, res, next) => {
  const { developer } = req.body
  if (developer && !(await Developer.exists({ _id: developer }))) {
    return res.status(400).json({ errors: { developer: 'developer not found' } })
  }
  next()
}

router.get('/', async (req, res) => {
  const { q, category, page, limit = 20 } = listQuerySchema.parse(req.query)

  const filter = {}
  if (q) filter.name = { $regex: q, $options: 'i' } // contém, sem distinguir maiúsculas
  if (category) filter.category = category

  const query = Item.find(filter).sort('name')
  if (page === undefined) return res.json(await query)

  const count = await Item.countDocuments(filter)
  const pages = Math.max(1, Math.ceil(count / limit))
  if (page > pages) throw notFound(`page ${page} of ${pages}`)
  const results = await query.skip((page - 1) * limit).limit(limit)
  res.json({ count, page, pages, results })
})

router.get('/:id', async (req, res) => {
  const item = await Item.findById(req.params.id)
    .populate('developer', 'name country')
    .orFail(notFound('item not found'))
  res.json(item)
})

router.post('/', validate(itemSchema), checkDeveloper, async (req, res) => {
  const item = await Item.create(req.body)
  res.status(201).location(`/api/items/${item._id}`).json(item)
})

router.put('/:id', validate(itemSchema), checkDeveloper, async (req, res) => {
  const item = await Item.findByIdAndUpdate(req.params.id, req.body, opts).orFail(notFound('item not found'))
  res.json(item)
})

// Bónus A: só os campos enviados mudam
router.patch('/:id', validate(itemPatchSchema), checkDeveloper, async (req, res) => {
  const item = await Item.findByIdAndUpdate(req.params.id, req.body, opts).orFail(notFound('item not found'))
  res.json(item)
})

router.delete('/:id', async (req, res) => {
  await Item.findByIdAndDelete(req.params.id).orFail(notFound('item not found'))
  res.status(204).end()
})

export default router
