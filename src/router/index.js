import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import FormFetch from '../pages/FormFetch.vue'
import NotFound from '../pages/NotFound.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/form', component: FormFetch },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
