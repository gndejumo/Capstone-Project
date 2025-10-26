<script setup>
import { onBeforeMount, ref } from 'vue';
import { useGlobalStore } from '../stores/global';
const { user, logout } = useGlobalStore();
import { useRouter } from 'vue-router'; 

const router = useRouter();
const store = useGlobalStore();

function handleLogout() {
  logout();
  router.push('/login');
};

</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <router-link class="navbar-brand" to="/">Xelor</router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">

          <li class="nav-item">
            <router-link class="nav-link" to="/">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/products">Products</router-link>
          </li>

          <li class="nav-item" v-if="user.token && user.isAdmin">
            <router-link class="nav-link" :to="{ name: 'AddProduct' }">Add Product</router-link>
          </li>

          <li class="nav-item" v-if="user.token && !user.isAdmin">
            <router-link class="nav-link" to="/cart">View Cart</router-link>
          </li>

          <li class="nav-item" v-if="user.token && !user.isAdmin">
            <router-link class="nav-link" to="/orders">Order History</router-link>
          </li>

          <li class="nav-item" v-if="!user.token">
            <router-link class="nav-link" to="/register">Register</router-link>
          </li>
          <li class="nav-item" v-if="!user.token">
            <router-link class="nav-link" to="/login">Login</router-link>
          </li>

          <li class="nav-item" v-if="user.token && user.isAdmin">
          <router-link class="nav-link" to="/admin">Admin Dashboard</router-link>
          </li>

          <li class="nav-item" v-if="user.token">
            <button class="btn btn-link nav-link" @click="handleLogout">Logout</button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
