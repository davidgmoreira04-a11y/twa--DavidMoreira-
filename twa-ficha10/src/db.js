import mongoose from 'mongoose'
import { config } from './config.js'

// O único sítio que conhece o URI. 3 s para o erro aparecer depressa se o mongod estiver parado.
export const connectDb = () =>
  mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 3000 })
