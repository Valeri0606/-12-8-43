import { defineStore } from 'pinia'

export const useBookStore = defineStore('books', {
  state: () => ({

    books: JSON.parse(localStorage.getItem('books')) || [
      { id: 1, title: 'Война и мир', author: 'Лев Толстой', year: 1869 },
      { id: 2, title: 'Преступление и наказание', author: 'Фёдор Достоевский', year: 1866 },
      { id: 3, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', year: 1967 }
    ],
    apiBooks: null,
    newBook: {
      title: '',
      author: '',
      year: ''
    },
    message: ''
  }),

  getters: {
    totalBooks: (state) => state.books.length,
    apiBooksCount: (state) => state.apiBooks ? state.apiBooks.length : 0
  },

  actions: {
    addBook() {
      console.log('addBook вызван')
      if (this.newBook.title && this.newBook.author && this.newBook.year) {
        const book = {
          id: this.books.length + 1,
          title: this.newBook.title,
          author: this.newBook.author,
          year: parseInt(this.newBook.year)
        }
        
        this.books.push(book)
        
        // СОХРАНЯЕМ В localStorage
        localStorage.setItem('books', JSON.stringify(this.books))
        
        console.log('Книга добавлена, теперь книг:', this.books.length)
        
        this.message = 'Книга добавлена!'
        this.newBook = { title: '', author: '', year: '' }
        setTimeout(() => { this.message = '' }, 3000)
      } else {
        this.message = 'Заполните все поля!'
        setTimeout(() => { this.message = '' }, 2000)
      }
    },

    async fetchBooksFromApi() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
        const data = await response.json()
        this.apiBooks = data
      } catch (error) {
        console.error('Ошибка:', error)
        this.message = 'Ошибка загрузки!'
      }
    },

    async sendForm() {
      if (this.newBook.title && this.newBook.author && this.newBook.year) {
        const formData = {
          title: this.newBook.title,
          author: this.newBook.author,
          year: this.newBook.year,
          userId: 1
        }

        try {
          const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
          })
          
          const result = await response.json()
          
          const newBook = {
            id: this.books.length + 1,
            title: this.newBook.title,
            author: this.newBook.author,
            year: parseInt(this.newBook.year)
          }
          
          this.books.push(newBook)
          
          // СОХРАНЯЕМ В localStorage
          localStorage.setItem('books', JSON.stringify(this.books))
          
          this.message = 'Отправлено на сервер! ID: ' + result.id
          this.newBook = { title: '', author: '', year: '' }
          console.log('Ответ сервера: ', newBook)
          setTimeout(() => { this.message = '' }, 3000)
        } catch (error) {
          console.error('Ошибка:', error)
          this.message = 'Ошибка отправки!'
        }
      } else {
        this.message = 'Заполните все поля!'
        setTimeout(() => { this.message = '' }, 2000)
      }
    }
  }
})