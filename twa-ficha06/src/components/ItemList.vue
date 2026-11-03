<script setup>
defineProps({
  items: { type: Array, required: true }
})
</script>

<template>
  <ul>
    <li v-for="item in items" :key="item.id">
      <RouterLink :to="`/items/${item.id}`">
        {{ item.name }} — {{ item.price }} €
      </RouterLink>
    </li>
  </ul>
</template>