<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { items, status, error, ensureLoaded } from '../store.js'
import ItemDetail from '../components/ItemDetail.vue'

const route = useRoute()

onMounted(ensureLoaded)

const id = computed(() => Number(route.params.id))
const item = computed(() => items.value?.find((i) => i.id === id.value) ?? null)
</script>

<template>
  <section>
    <p><RouterLink to="/">← Voltar ao catálogo</RouterLink></p>

    <p v-if="status === 'loading'">A carregar...</p>
    <p v-else-if="status === 'error'">Erro: {{ error }}</p>
    <ItemDetail v-else-if="item" :item="item" />
    <p v-else-if="status === 'ready'">Item não encontrado.</p>
  </section>
</template>