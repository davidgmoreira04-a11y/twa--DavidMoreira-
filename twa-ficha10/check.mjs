import assert from 'node:assert/strict'

// Correr `npm run seed` antes deste script
const BASE = process.env.BASE || 'http://localhost:3000/api'
const json = { 'Content-Type': 'application/json' }
const MISSING = '000000000000000000000000' // bem formado, não existe

let res = await fetch(`${BASE}/items`)
assert.equal(res.status, 200)
const all = await res.json()
assert.ok(all.length >= 10)
const [first] = all
assert.match(first._id, /^[0-9a-f]{24}$/)

// detalhe com populate
res = await fetch(`${BASE}/items/${first._id}`)
assert.equal(res.status, 200)
const detail = await res.json()
assert.ok(detail.developer.name && detail.developer.country)

// procura, categoria e paginação feitas pela base de dados
res = await fetch(`${BASE}/items?q=portal`)
assert.equal((await res.json()).length, 1)
res = await fetch(`${BASE}/items?category=Puzzle`)
assert.equal((await res.json()).length, 2)
res = await fetch(`${BASE}/items?page=1&limit=3`)
const pageBody = await res.json()
assert.deepEqual([pageBody.count, pageBody.pages, pageBody.results.length], [10, 4, 3])
res = await fetch(`${BASE}/items?page=abc`)
assert.equal(res.status, 400)
assert.ok((await res.json()).errors.page)

// id inexistente ou mal formado → 404 em JSON, nunca 500
for (const id of [MISSING, 'abc']) {
  res = await fetch(`${BASE}/items/${id}`)
  assert.equal(res.status, 404)
  assert.ok((await res.json()).error)
}

// POST com corpo mau
res = await fetch(`${BASE}/items`, { method: 'POST', headers: json, body: JSON.stringify({ name: 'ab', price: -1 }) })
assert.equal(res.status, 400)
assert.deepEqual(Object.keys((await res.json()).errors).sort(), ['name', 'price'])

// POST com developer que não existe (bónus B)
res = await fetch(`${BASE}/items`, { method: 'POST', headers: json, body: JSON.stringify({ name: 'Chess', price: 5, developer: MISSING }) })
assert.equal(res.status, 400)
assert.ok((await res.json()).errors.developer)

// POST com corpo bom
res = await fetch(`${BASE}/items`, { method: 'POST', headers: json, body: JSON.stringify({ name: 'Chess', price: 19.9 }) })
assert.equal(res.status, 201)
const created = await res.json()
assert.ok(created._id && created.createdAt)
assert.equal(created.category, 'misc')
assert.equal(res.headers.get('location'), `/api/items/${created._id}`)

// PUT devolve o documento NOVO
res = await fetch(`${BASE}/items/${created._id}`, { method: 'PUT', headers: json, body: JSON.stringify({ name: 'Chess Deluxe', price: 25 }) })
assert.equal(res.status, 200)
assert.equal((await res.json()).name, 'Chess Deluxe')

// PATCH só muda o que é enviado (bónus A)
res = await fetch(`${BASE}/items/${created._id}`, { method: 'PATCH', headers: json, body: JSON.stringify({ price: 30 }) })
const patched = await res.json()
assert.deepEqual([patched.name, patched.price], ['Chess Deluxe', 30])

// DELETE duas vezes → 204, depois 404
res = await fetch(`${BASE}/items/${created._id}`, { method: 'DELETE' })
assert.equal(res.status, 204)
res = await fetch(`${BASE}/items/${created._id}`, { method: 'DELETE' })
assert.equal(res.status, 404)

// developers (e o outro lado da relação, bónus D)
res = await fetch(`${BASE}/developers`)
assert.ok((await res.json()).length >= 9)
res = await fetch(`${BASE}/developers/${detail.developer._id}`)
assert.ok((await res.json()).items.length >= 1)
res = await fetch(`${BASE}/developers/abc`)
assert.equal(res.status, 404)

console.log('check.mjs: tudo OK')
