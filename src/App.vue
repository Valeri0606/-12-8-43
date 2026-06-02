<template>
  <div>
    <div>
      <h1>Библиотека книг</h1>
    </div>

    <div>
      <a href="/">Главная</a> | 
      <a href="/api">API книги</a> | 
      <a href="/form">Добавить книгу</a>
    </div>

    <div>
      <router-view />
    </div>

    <hr>
    <p>Создано с Vue 3 + Pinia</p>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>