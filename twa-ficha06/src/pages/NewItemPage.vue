<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ensureLoaded, addItem } from '../store.js'
import ItemForm from '../components/ItemForm.vue'

const router = useRouter()

onMounted(ensureLoaded)

function onSave(newItem) {
  const id = addItem(newItem)
  router.push(`/items/${id}`)
}
</script>

<template>
  <section>
    <p><RouterLink to="/">← Voltar ao catálogo</RouterLink></p>
    <h1>Novo Item</h1>
    <ItemForm @save="onSave" />
  </section>
</template>