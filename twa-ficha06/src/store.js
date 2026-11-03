import { ref } from 'vue'
import { getJSON } from './api/getJSON.js'

export const items = ref(null)
export const status = ref('idle')

export async function load() {
  status.value = 'loading'
  items.value = await getJSON('/items.json')
  status.value = 'ready' // adicionar try/catch para 'error'
}

export function addItem(item) {
  const id = Math.max(0, ...items.value.map((i) => i.id)) + 1
  items.value.push({ id, ...item })
  return id
}