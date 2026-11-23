import { z } from 'zod'

export const itemSchema = z.object({
  name: z.string().trim().min(3, 'at least 3 characters'),
  price: z.number().positive('must be > 0'),
  category: z.string().trim().min(1).default('misc'),
  tags: z.array(z.string()).default([]),
})

export const itemPatchSchema = itemSchema.partial()