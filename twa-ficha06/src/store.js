import { ref } from 'vue'
import { getJSON } from './api/getJSON.js'

export const items = ref(null)
export const status = ref('idle')
export const error = ref(null) // 1. Adicionar a ref de erro

export async function load() {
  status.value = 'loading'
  error.value = null
  try {
    // 2. Envolver o fetch em try/catch
    items.value = await getJSON('/items.json')
    status.value = 'ready'
  } catch (err) {
    error.value = err.message || String(err)
    status.value = 'error'
  }
}

// 3. Criar a função ensureLoaded
export function ensureLoaded() {
  if (!items.value && status.value === 'idle') {
    load()
  }
}

export function addItem(item) {
  const id = Math.max(0, ...items.value.map((i) => i.id)) + 1
  items.value.push({ id, ...item })
  return id
}