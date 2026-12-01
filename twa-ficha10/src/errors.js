import { ZodError } from 'zod'
import mongoose from 'mongoose'

const { ValidationError, CastError } = mongoose.Error

export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export function notFound(message = 'Not found') {
  return new HttpError(404, message)
}

// { price: ValidatorError, … } → { price: 'must be > 0' } — o mesmo formato do zod
export const mongoErrors = (err) =>
  Object.fromEntries(Object.entries(err.errors).map(([field, e]) => [field, e.message]))

export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    const errors = Object.fromEntries(
      err.issues.map((i) => [i.path.join('.') || 'body', i.message])
    )
    return res.status(400).json({ errors })
  }

  if (err instanceof SyntaxError && err.status === 400) {
    return res.status(400).json({ error: 'Invalid JSON' })
  }

  // Erros do Mongoose: o modelo recusou o documento / o _id não é um ObjectId
  if (err instanceof ValidationError) return res.status(400).json({ errors: mongoErrors(err) })
  if (err instanceof CastError && err.path === '_id') return res.status(404).json({ error: 'not found' })

  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message })
  }

  console.error(err.stack)
  return res.status(500).json({ error: 'internal error' })
}
