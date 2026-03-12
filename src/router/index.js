import { createRouter, createWebHistory } from 'vue-router'
import Login from "../component/Login/LoginPage.vue";
import Finance from '../pages/Finance.vue'
import IncomeForm from '../pages/IncomeForm.vue'
import ExpenseForm from '../pages/ExpenseForm.vue'
import ExpenseDetails from '../pages/ExpenseDetails.vue'
import Reports from '../pages/Reports.vue'

const routes = [
  { path: '/', redirect: '/Login' },
  { path: '/Login', component: Login },
  { path: '/finance', component: Finance },
  { path: '/income', component: IncomeForm },
  { path: '/expense', component: ExpenseForm },
  { path: '/expense/:id', component: ExpenseDetails },
  { path: '/reports', component: Reports },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
