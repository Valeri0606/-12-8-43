<template>
  <div>
    <h1>Книги из интернета</h1>
    
    <button @click="loadData">
      {{ loading ? 'Загрузка...' : 'Загрузить книги' }}
    </button>

    <div v-if="store.apiBooks">
      <p>Загружено книг: {{ store.apiBooksCount }}</p>
      <div v-for="book in store.apiBooks" :key="book.id">
        <hr>
        <p><strong>{{ book.title }}</strong></p>
        <p>{{ book.body.substring(0, 100) }}...</p>
      </div>
    </div>

    <div v-else>
      <p>Нажмите кнопку для загрузки</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useBookStore } from '../stores/bookStore'

const store = useBookStore()
const loading = ref(false)

const loadData = async () => {
  loading.value = true
  await store.fetchBooksFromApi()
  loading.value = false
}
</script>