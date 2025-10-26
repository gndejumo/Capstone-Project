<template>
  <div class="container mt-5">
    <div class="card shadow p-4">
      <h2 class="mb-4">Edit Product</h2>
      <form @submit.prevent="updateProduct">
        <div class="mb-3">
          <label class="form-label">Product Name</label>
          <input v-model="name" class="form-control" placeholder="Product Name" required />
        </div>

        <div class="mb-3">
          <label class="form-label">Description</label>
          <textarea v-model="description" class="form-control" placeholder="Description" required></textarea>
        </div>

        <div class="mb-3">
          <label class="form-label">Price</label>
          <input v-model.number="price" type="number" min="0" class="form-control" placeholder="Price" required />
        </div>

        <button class="btn btn-primary w-100">Save Changes</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../api';
import { useGlobalStore } from '../stores/global';
import { Notyf } from 'notyf';

const { user } = useGlobalStore();
const route = useRoute();
const router = useRouter();
const notyf = new Notyf();

const productId = route.params.id;

const name = ref('');
const description = ref('');
const price = ref(0);

const fetchProduct = async () => {
  try {
    const res = await api.get(`/products/${productId}`);
    name.value = res.data.name;
    description.value = res.data.description;
    price.value = res.data.price;
  } catch (err) {
    console.error('Failed to fetch product:', err);
    notyf.error('Failed to load product data');
  }
};

const updateProduct = async () => {
  try {
    await api.patch(
      `/products/${productId}/update`,
      {
        name: name.value,
        description: description.value,
        price: price.value
      },
      {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      }
    );
    notyf.success('Product updated successfully!');
    router.push('/admin');
  } catch (err) {
    console.error('Failed to update product:', err);
    notyf.error('Product update failed');
  }
};

onMounted(fetchProduct);
</script>
