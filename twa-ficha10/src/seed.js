import { readFile } from 'node:fs/promises'
import mongoose from 'mongoose'
import { connectDb } from './db.js'
import { Item } from './entities/items/model.js'
import { Developer } from './entities/developers/model.js'

const data = JSON.parse(await readFile(new URL('../data/items.json', import.meta.url), 'utf8'))

await connectDb()

// 1.º os developers (únicos, tirados do JSON) — os itens apontam para eles
const byName = new Map()
for (const { developer } of data) if (developer) byName.set(developer.name, developer)

await Developer.deleteMany({})
const developers = await Developer.insertMany([...byName.values()])
const idOf = new Map(developers.map((d) => [d.name, d._id]))

// 2.º os itens, com o _id no lugar do objeto embutido (o id numérico do JSON é retirado)
await Item.deleteMany({})
const docs = await Item.insertMany(
  data.map(({ id, developer, ...item }) => ({ ...item, developer: idOf.get(developer?.name) }))
)

console.log(`developers: ${developers.length} · items: ${docs.length}`)
await mongoose.disconnect()
