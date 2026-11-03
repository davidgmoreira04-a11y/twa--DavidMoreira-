<script setup>
import { ref, computed, onMounted } from 'vue'
import { items, status, load } from '../store.js'
import ItemList from '../components/ItemList.vue' // ajusta o caminho conforme a tua Ficha 05

const query = ref('')

// Carrega os itens no store se ainda não tiverem sido carregados
onMounted(() => {
  if (!items.value) load()
})

const filteredItems = computed(() => {
  if (!items.value) return []
  return items.value.filter(i =>
    i.name.toLowerCase().includes(query.value.toLowerCase())
  )
})
</script>

<template>
  <div>
    <h1>Catálogo</h1>
    <input v-model="query" placeholder="Pesquisar..." />

    <p v-if="status === 'loading'">A carregar...</p>
    <ItemList v-else-if="items" :items="filteredItems" />
  </div>
</template>