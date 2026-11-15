<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { items, status, error, ensureLoaded } from '../store.js'
import ItemList from '../components/ItemList.vue'

const router = useRouter()

const query = ref('')
const category = ref('')
const sortBy = ref('name')

onMounted(ensureLoaded)

const categories = computed(() => {
  if (!items.value) return []
  return [...new Set(items.value.map((i) => i.category).filter(Boolean))].sort()
})

const filteredItems = computed(() => {
  if (!items.value) return []
  const q = query.value.trim().toLowerCase()

  return items.value
    .filter((i) => {
      const matchesQuery =
        !q ||
        i.name?.toLowerCase().includes(q) ||
        i.category?.toLowerCase().includes(q) ||
        i.description?.toLowerCase().includes(q)
      const matchesCategory = !category.value || i.category === category.value
      return matchesQuery && matchesCategory
    })
    .slice()
    .sort((a, b) => {
      if (sortBy.value === 'price') {
        return (Number(a.price) || 0) - (Number(b.price) || 0)
      }
      return String(a.name ?? '').localeCompare(String(b.name ?? ''))
    })
})

function onSelect(itemOrId) {
  const id = typeof itemOrId === 'object' ? itemOrId.id : itemOrId
  router.push(`/items/${id}`)
}
</script>

<template>
  <section>
    <h1>Catálogo</h1>

    <div class="controls">
      <input
        v-model="query"
        type="search"
        placeholder="Pesquisar..."
      />

      <select v-model="category">
        <option value="">Todas as categorias</option>
        <option v-for="c in categories" :key="c" :value="c">
          {{ c }}
        </option>
      </select>

      <select v-model="sortBy">
        <option value="name">Ordenar por nome</option>
        <option value="price">Ordenar por preço</option>
      </select>

      <RouterLink to="/items/new">+ Novo item</RouterLink>
    </div>

    <p v-if="status === 'loading'">A carregar...</p>
    <p v-else-if="status === 'error'">Erro: {{ error }}</p>
    <ItemList
      v-else-if="status === 'ready'"
      :items="filteredItems"
      @select="onSelect"
    />
  </section>
</template>