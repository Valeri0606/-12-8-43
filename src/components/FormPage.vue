<template>
  <div>
    <h1>Добавить новую книгу</h1>
    
    <div>
      <label>Название книги:</label>
      <input type="text" v-model="store.newBook.title">
    </div>

    <div>
      <label>Автор:</label>
      <input type="text" v-model="store.newBook.author">
    </div>

    <div>
      <label>Год издания:</label>
      <input type="number" v-model="store.newBook.year">
    </div>

    <div>
      <button @click="addLocalBook">Добавить в библиотеку</button>
      <button @click="sendToServer">Отправить на сервер</button>
    </div>

    <div v-if="store.message">
      <p>{{ store.message }}</p>
    </div>

    <div v-if="store.newBook.title || store.newBook.author || store.newBook.year">
      <h3>Превью:</h3>
      <p>Название: {{ store.newBook.title || '-' }}</p>
      <p>Автор: {{ store.newBook.author || '-' }}</p>
      <p>Год: {{ store.newBook.year || '-' }}</p>
    </div>
  </div>
</template>

<script>
import { useBookStore } from '../stores/bookStore'

export default {
  name: 'FormPage',
  
  computed: {
    store() {
      return useBookStore()
    }
  },
  
  methods: {
    addLocalBook() {
      this.store.addBook()
    },
    sendToServer() {
      this.store.sendForm()
    }
  }
}
</script>