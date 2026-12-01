import express from 'express'
import itemsRouter from './entities/items/router.js'
import developersRouter from './entities/developers/router.js'
import { notFound, errorHandler } from './errors.js'

const app = express()

app.use(express.json())

app.use('/api/items', itemsRouter)
app.use('/api/developers', developersRouter)

// 404 para rotas inexistentes
app.use((req, res, next) => next(notFound()))

// Error handler centralizado (sempre no fim)
app.use(errorHandler)

export default app
