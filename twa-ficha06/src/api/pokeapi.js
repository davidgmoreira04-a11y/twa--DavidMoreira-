// src/api/pokeapi.js
import { getJSON } from './getJSON.js'

const BASE = 'https://pokeapi.co/api/v2'
export const PAGE = 20

export const list = (page = 1) => getJSON(
  `${BASE}/pokemon?limit=${PAGE}&offset=${(page - 1) * PAGE}`
)

export const get = (name) => getJSON(`${BASE}/pokemon/${name}`)