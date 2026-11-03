<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { items, status, load } from '../store.js'
import ItemDetail from '../components/ItemDetail.vue'

const route = useRoute()

onMounted(() => {
  if (!items.value) load()
})

// Converte route.params.id para número e procura no store
const item = computed(() =>
  items.value?.find((i) => i.id === Number(route.params.id))
)
</script>

<template>
  <div>
    <RouterLink to="/">&larr; Voltar ao catálogo</RouterLink>

    <p v-if="status === 'loading'">Loading...</p>
    <p v-else-if="status === 'error'">Erro ao carregar dados.</p>
    
    <!-- Se encontrou o item, mostra o componente ItemDetail -->
    <ItemDetail v-else-if="item" :item="item" />
    
    <!-- Se o id não existe na lista -->
    <p v-else>Não encontrado.</p>
  </div>
</template>