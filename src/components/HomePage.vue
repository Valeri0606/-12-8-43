<template>
  <div>
    <h1>Домашняя библиотека</h1>
    
    <h2>О приложении</h2>
    <p>Приложение для управления библиотекой книг</p>
    
    <h2>Статистика</h2>
    <p>Всего книг: {{ store.books.length }}</p>
    
    <h2>Список книг</h2>
    <div v-for="book in store.books" :key="book.id">
      <hr>
      <p><strong>{{ book.title }}</strong></p>
      <p>Автор: {{ book.author }}</p>
      <p>Год: {{ book.year }}</p>
    </div>
  </div>
</template>

<script>
import { useBookStore } from '../stores/bookStore'

export default {
  name: 'HomePage',
  
  setup() {
    const store = useBookStore()
    return { store }
  }
}
</script>