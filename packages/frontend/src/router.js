import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import CustomerList from './views/Customer/CustomerList.vue'
import SupplierList from './views/Supplier/SupplierList.vue'
import ProductList from './views/Product/ProductList.vue'
import OrderList from './views/Order/OrderList.vue'
import StockList from './views/Stock/StockList.vue'
import PurchaseList from './views/Purchase/PurchaseList.vue'
import QualityCheckList from './views/QualityCheck/QualityCheckList.vue'
import ShipmentList from './views/Shipment/ShipmentList.vue'
import Profile from './views/Profile.vue'
import Login from './views/Login.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/customers', component: CustomerList },
  { path: '/suppliers', component: SupplierList },
  { path: '/products', component: ProductList },
  { path: '/orders', component: OrderList },
  { path: '/stocks', component: StockList },
  { path: '/purchases', component: PurchaseList },
  { path: '/quality-checks', component: QualityCheckList },
  { path: '/shipments', component: ShipmentList },
  { path: '/profile', component: Profile },
  { path: '/login', component: Login }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
