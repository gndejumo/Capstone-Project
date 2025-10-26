<template>

  	<div class="container py-5">
    	<div v-if="loading" class="text-center my-5">
      	<div class="spinner-border text-primary" role="status" />
    </div>

    <div v-else-if="error" class="alert alert-danger text-center">
      {{ error }}
    </div>

    <div v-else class="row align-items-center">
      <div class="col-md-6">
        <img
          :src="product.image || `https://placehold.co/600x400/63c3ff/ffffff?font=raleway&text=${encodeURIComponent(product.name)}`"
          :alt="product.name"
          class="img-fluid rounded shadow-sm"
        />
      </div>

      <div class="col-md-6">
        <h2>{{ product.name }}</h2>
        <p class="text-muted">{{ product.description }}</p>
        <h4 class="fw-bold mb-3">₱{{ Number(product.price).toLocaleString() }}</h4>

        <div class="mt-3 d-flex align-items-center gap-2" v-if="!globalStore.user.isAdmin">
          <input
            type="number"
            v-model="quantity"
            min="1"
            class="form-control w-auto"
            style="max-width: 80px"
          />
          <button class="btn btn-danger" @click="addToCart">
            <i class="bi bi-cart-plus me-2"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios';
import { useCartStore } from '../stores/cart';
import { Notyf } from 'notyf';
import { useGlobalStore } from '../stores/global';

const globalStore = useGlobalStore();


const API_BASE_URL = 'https://shdhzxlfxc.execute-api.us-west-2.amazonaws.com/production';

const route = useRoute();
const router = useRouter();
const cartStore = useCartStore();
const notyf = new Notyf();

const product = ref({});
const quantity = ref(1);
const loading = ref(true);
const error = ref('');

onMounted(async () => {
  const productId = route.params.id;

  try {
    const res = await axios.get(`${API_BASE_URL}/products/${productId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });

    product.value = res.data.product || res.data;
    loading.value = false;
  } catch (err) {
    console.error(err);
    error.value = 'Failed to load product.';
    loading.value = false;
  }
});

async function addToCart() {
  const token = localStorage.getItem('token');

  if (!token) {
    notyf.error('Please register to add items to your cart.');
    router.push('/register');
    return;
  }

  try {
    await cartStore.addToCart(product.value, quantity.value);
    notyf.success('Added to Cart.');
    router.push('/cart');
  } catch (err) {
    console.error(err);
    notyf.error('Failed to add to cart.');
  }
}


</script>

<style scoped>
img {
  max-height: 400px;
  object-fit: cover;
}
</style>
