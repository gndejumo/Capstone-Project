<template>
  <div class="container mt-5">
    <h2 class="mb-4">Admin Product Management</h2>

    <div class="mb-3 text-end">
      <router-link to="/add-product" class="btn btn-success">
        <i class="bi bi-plus-circle"></i> Add Product
      </router-link>
    </div>

    <div v-if="products.length">
      <div
        v-for="product in products"
        :key="product._id"
        class="card mb-3 shadow-sm"
      >
        <div class="card-body">
          <h5 class="card-title">{{ product.name }}</h5>
          <p class="card-text">{{ product.description }}</p>
          <p class="card-text fw-bold">₱{{ product.price.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}</p>

          <span class="badge" :class="product.isActive ? 'bg-success' : 'bg-danger'">
            {{ product.isActive ? 'Active' : 'Inactive' }}
          </span>

          <div class="mt-3">
            <button
              class="btn btn-primary btn-sm me-2"
              @click="$router.push(`/edit-product/${product._id}`)"
            >
              <i class="bi bi-pencil-square"></i> Edit
            </button>

            <button
              v-if="product.isActive"
              class="btn btn-danger btn-sm me-2"
              @click="disableProduct(product._id)"
            >
              <i class="bi bi-x-circle"></i> Disable
            </button>

            <button
              v-else
              class="btn btn-warning btn-sm me-2"
              @click="activateProduct(product._id)"
            >
              <i class="bi bi-check-circle"></i> Activate
            </button>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="alert alert-info">No products found.</div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import api from '../api';
import { useGlobalStore } from '../stores/global';

const { user } = useGlobalStore();
const products = ref([]);

const fetchProducts = async () => {
  try {
    const res = await api.get('/products/all', {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    });
    products.value = res.data;
  } catch (err) {
    console.error('Failed to fetch products:', err);
  }
};

const disableProduct = async (id) => {
  try {
    await api.patch(`/products/${id}/archive`, {}, {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    });
    fetchProducts();
  } catch (err) {
    console.error('Failed to disable product:', err);
  }
};

const activateProduct = async (id) => {
  try {
    await api.patch(`/products/${id}/activate`, {}, {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    });
    fetchProducts();
  } catch (err) {
    console.error('Failed to activate product:', err);
  }
};

onMounted(fetchProducts);
</script>
