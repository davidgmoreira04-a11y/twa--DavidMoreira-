<!-- src/pages/PokemonPage.vue -->
<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLoad } from '../composables/useLoad.js'
import { list, PAGE } from '../api/pokeapi.js'

const route = useRoute()
const router = useRouter()

// O URL é a fonte de verdade (se não houver ?page=, assume 1)
const page = computed(() => Number(route.query.page ?? 1))

// O onMounted dentro do useLoad faz o primeiro pedido; o watch faz os seguintes
const { status, error, data, load } = useLoad(() => list(page.value))
watch(page, load)

// Total de páginas calculado a partir do count devolvido pela API
const pages = computed(() => Math.ceil((data.value?.count ?? 0) / PAGE))

function go(p) {
  router.push({ query: { page: p } })
}
</script>

<template>
  <div>
    <h1>Pokémon</h1>

    <div>
      <button :disabled="page <= 1" @click="go(page - 1)">&lt; Anterior</button>
      <span> Página {{ page }} de {{ pages }} </span>
      <button :disabled="page >= pages" @click="go(page + 1)">Seguinte &gt;</button>
    </div>

    <p v-if="status === 'loading'">Loading...</p>
    <p v-else-if="status === 'error'">{{ error }}</p>
    <ul v-else-if="data">
      <li v-for="p in data.results" :key="p.name">
        {{ p.name }}
      </li>
    </ul>
  </div>
</template>