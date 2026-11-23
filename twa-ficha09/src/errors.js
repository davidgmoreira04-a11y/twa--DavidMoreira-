import { ZodError } from 'zod'

export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export function notFound(message = 'Not found') {
  return new HttpError(404, message)
}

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

  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message })
  }

  console.error(err.stack)
  return res.status(500).json({ error: 'internal error' })
}