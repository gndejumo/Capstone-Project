<template>
  <div class="container mt-5">
    <h1>Welcome, {{ user.email }}</h1>
    <p>This is the user dashboard.</p>

    <router-link class="btn btn-primary" to="/cart">View Cart</router-link>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useGlobalStore } from '../stores/global';
import { onMounted } from 'vue';

const router = useRouter();
const { user } = useGlobalStore();

onMounted(() => {
  if (!user.token || user.isAdmin) {
    router.push('/');
  }
});
</script>
