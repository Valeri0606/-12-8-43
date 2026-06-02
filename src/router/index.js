import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../components/HomePage.vue'     
import ApiPage from '../components/ApiPage.vue'       
import FormPage from '../components/FormPage.vue'      

const routes = [
  { path: '/', name: 'home', component: HomePage },       
  { path: '/api', name: 'api', component: ApiPage },      
  { path: '/form', name: 'form', component: FormPage }     
]

const router = createRouter({
  history: createWebHistory(),  
  routes
})

export default router