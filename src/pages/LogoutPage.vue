<script setup>
import { useGlobalStore } from '../stores/global';
import { useRouter } from 'vue-router';

const globalStore = useGlobalStore();
const router = useRouter();

function logout() {
  globalStore.clearUser();
  router.push({ path: '/login' });
}
</script>

<template>
</template>