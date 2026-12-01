import mongoose from 'mongoose'
import app from './app.js'
import { config } from './config.js'
import { connectDb } from './db.js'

// Primeiro a base de dados, depois a porta
await connectDb()
console.log('MongoDB:', mongoose.connection.name)

app.listen(config.port, () => console.log(`http://localhost:${config.port} (${config.env})`))
