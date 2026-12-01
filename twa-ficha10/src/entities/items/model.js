import mongoose from 'mongoose'
import { CATEGORIES } from './schema.js'

const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: [3, 'at least 3 characters'] },
  price: { type: Number, required: true, min: [0.01, 'must be > 0'] },
  category: { type: String, enum: CATEGORIES, default: 'misc' },
  tags: [String],
  developer: { type: mongoose.Schema.Types.ObjectId, ref: 'Developer' }, // ref = nome do modelo
}, { timestamps: true })

export const Item = mongoose.model('Item', schema) // modelo 'Item' → coleção 'items'
