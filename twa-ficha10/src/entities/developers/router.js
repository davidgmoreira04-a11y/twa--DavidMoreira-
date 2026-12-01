import { Router } from 'express'
import { notFound } from '../../errors.js'
import { Developer } from './model.js'
import { Item } from '../items/model.js'

const router = Router()

router.get('/', async (req, res) => {
  res.json(await Developer.find().sort('name'))
})

// Bónus D: o outro lado da relação, sem o developer guardar lista nenhuma
router.get('/:id', async (req, res) => {
  const developer = await Developer.findById(req.params.id).orFail(notFound('developer not found'))
  const items = await Item.find({ developer: developer._id }).sort('name')
  res.json({ ...developer.toJSON(), items })
})

export default router
