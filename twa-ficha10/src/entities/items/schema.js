import { z } from 'zod'

// Usada aqui (zod: o que um pedido pode trazer) e no model.js (Mongoose: o que um documento pode ter)
export const CATEGORIES = ['RPG', 'Puzzle', 'Metroidvania', 'Simulation', 'Platformer', 'Roguelike', 'Sandbox', 'misc']

const objectId = z.string().regex(/^[0-9a-f]{24}$/i, 'invalid id')

const fields = {
  name: z.string().trim().min(3, 'at least 3 characters'),
  price: z.number().positive('must be > 0'),
  category: z.enum(CATEGORIES),
  tags: z.array(z.string()),
  developer: objectId,
}

export const itemSchema = z.object({
  ...fields,
  category: fields.category.default('misc'),
  tags: fields.tags.default([]),
  developer: fields.developer.optional(),
})

// PATCH: só os campos enviados (sem valores por omissão)
export const itemPatchSchema = z.object(fields).partial()

export const listQuerySchema = z.object({
  q: z.string().trim().optional(),
  category: z.enum(CATEGORIES).optional(),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().max(100).optional(),
})
