<script setup>
defineProps({
  items: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['select'])
</script>

<template>
  <p v-if="!items.length">Nenhum item encontrado.</p>
  <ul v-else class="item-list">
    <li
      v-for="item in items"
      :key="item.id"
      @click="emit('select', item.id)"
      style="cursor: pointer;"
    >
      <strong>{{ item.name }}</strong>
      <span v-if="item.category"> — {{ item.category }}</span>
      <span v-if="item.price !== undefined"> ({{ item.price }} €)</span>
    </li>
  </ul>
</template>