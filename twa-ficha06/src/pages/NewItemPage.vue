<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { items, load, addItem } from '../store.js'
import ItemForm from '../components/ItemForm.vue'

const router = useRouter()

onMounted(() => {
  if (!items.value) load()
})

function onSave(item) {
  const id = addItem(item)
  router.push(`/items/${id}`)
}
</script>

<template>
  <div>
    <RouterLink to="/">&larr; Voltar</RouterLink>
    <h2>Novo Item</h2>
    <ItemForm @save="onSave" />
  </div>
</template>