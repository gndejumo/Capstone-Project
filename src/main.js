import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import 'notyf/notyf.min.css';
import { createApp } from 'vue'
import { createPinia } from 'pinia';
import { useGlobalStore } from './stores/global'
import App from './App.vue'
import RegisterPage from './pages/RegisterPage.vue';
import LoginPage from './pages/LoginPage.vue';
import ProductsCatalogPage from './pages/ProductsCatalogPage.vue';
import HomePage from './pages/HomePage.vue';
import AdminDashboardPage from './components/AdminDashboardPage.vue'
import AddProductPage from './pages/AddProductPage.vue';
import LogoutPage from './pages/LogoutPage.vue';
import CartViewPage from './pages/CartViewPage.vue';
import UserView from './components/UserView.vue';
import EditProduct from './components/EditProduct.vue';
import OrderHistoryPage from './pages/OrderHistoryPage.vue'


import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {   path: '/', 
            name: 'Home', 
            alias: '/home',
            component: HomePage
        },
        {
            path: '/products',
            name: 'Products',
            component: ProductsCatalogPage
        },
        {
            path: '/register',
            name: 'Register',
            component: RegisterPage
        },
        {
              path: '/login',
              name: 'Login',
              component: LoginPage,
              beforeEnter: (to, from, next) => {
                const store = useGlobalStore();
                if (store.user.token) {
                  next(store.user.isAdmin ? '/admin' : '/products');
                } else {
                  next();
                }
              }
        },
        {
            path: '/admin',
            name: 'AdminDashboard',
            component: AdminDashboardPage
        },
        {
            path: '/add-product',
            name: 'AddProduct',
            component: AddProductPage,
            meta: { requiresAuth: true, requiresAdmin: true }
        },
        {
            path: '/cart',
            name: 'CartView',
            component: CartViewPage,
        },
        {
            path: '/logout',
            name: 'Logout',
            component: LogoutPage
        },
        {
            path: '/user',
            name: 'UserView',
            component: UserView,
            meta: { requiresAuth: true, requiresNonAdmin: true }
        },
        {
            path: '/edit-product/:id',
            name: 'EditProduct',
            component: EditProduct
        },
        {
            path: '/orders',
            name: 'OrderHistory',
            component: OrderHistoryPage,
            meta: { requiresAuth: true, requiresNonAdmin: true }
        },
        {
          path: '/product/:id',
          name: 'ProductView',
          component: () => import('./pages/ProductViewPage.vue'),
        }

    ]
});

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app');
