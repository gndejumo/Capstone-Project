<template>
  <div class="container py-5">
    <h1 class="text-center mb-4">Our Products</h1>

    <div class="row g-4">
      <div
        v-for="product in products"
        :key="product._id"
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <div class="card h-100 shadow-sm">
          <img
            :src="product.image || `https://placehold.co/600x400/63c3ff/ffffff?font=raleway&text=${encodeURIComponent(product.name)}`"
            :alt="product.name"
            class="card-img-top"
          />
          <div class="card-body text-center">
            <h5 class="card-title">{{ product.name }}</h5>
            <p class="card-text">{{ product.description }}</p>
            <p class="fw-bold">₱{{ Number(product.price).toLocaleString() }}</p>

            <div class="input-group mb-2"
              v-if="!globalStore.user?.isAdmin">
              <span class="input-group-text">Qty</span>
              <input
                type="number"
                class="form-control"
                v-model.number="quantities[product._id]"
                min="1"
              />
            </div>

            <div class="d-flex gap-2">

              <button
                v-if="!globalStore.user?.isAdmin"
                class="btn flex-fill"
                :class="globalStore.user?.token ? 'btn-primary' : 'btn-danger disabled-btn'"
                @click="handleAddToCart(product)"
                :title="!globalStore.user?.token ? 'Login to add this product to your cart' : ''"
              >{{ globalStore.user?.token ? 'Add to Cart' : 'Add to Cart' }}
              </button>

              <button
                class="btn btn-outline-dark flex-fill"
                @click="viewProduct(product._id)">Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useCartStore } from '../stores/cart'
import { useGlobalStore } from '../stores/global'
import { useRouter } from 'vue-router'
import { Notyf } from 'notyf'
import 'notyf/notyf.min.css'

const API_BASE_URL = 'https://shdhzxlfxc.execute-api.us-west-2.amazonaws.com/production'

const notyf = new Notyf()
const products = ref([])
const quantities = ref({})
const cartStore = useCartStore()
const globalStore = useGlobalStore()
const router = useRouter()

onMounted(async () => {
  try {
    const res = await axios.get(`${API_BASE_URL}/products/active`)
    products.value = res.data.products || res.data

    products.value.forEach(product => {
      quantities.value[product._id] = 1
    })
  } catch (error) {
    console.error('Failed to fetch products:', error)
  }
})

async function handleAddToCart(product) {
  if (!globalStore.user?.token) {
    router.push('/login')
    return
  }

  if (globalStore.user?.isAdmin) {
    return
  }

  const quantity = quantities.value[product._id] || 1

  try {
    await cartStore.addToCart(product, quantity)
    notyf.success('Added to Cart.')
  } catch (error) {
    console.error('Add to cart failed:', error)
    notyf.error('Something went wrong.')
  }
}

function viewProduct(productId) {
    router.push(`/product/${productId}`)
}


</script>

<style scoped>
.card-img-top {
  object-fit: cover;
  height: 200px;
}
</style>
