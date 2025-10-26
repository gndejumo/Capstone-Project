<template>
  <div class="container py-5">
    <h2 class="mb-4 text-center">My Order History</h2>

    <div v-if="loading" class="text-center">
      <div class="spinner-border" role="status" />
    </div>

    <div v-else-if="orders.length === 0" class="alert alert-info text-center">
      You have no orders yet.
    </div>

    <div v-else>
      <div class="accordion" id="ordersAccordion">
        <div
          class="accordion-item"
          v-for="(order, index) in orders"
          :key="order._id">
          <h2 class="accordion-header" :id="'heading' + index">
            <button
              class="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              :data-bs-target="'#collapse' + index"
              aria-expanded="true"
              :aria-controls="'collapse' + index">
              Order #{{ index + 1 }} - ₱{{ order.totalPrice.toLocaleString() }}
              <span class="ms-auto small text-muted">
                {{ new Date(order.orderedOn).toLocaleString() }}
              </span>
            </button>
          </h2>
          <div
            :id="'collapse' + index"
            class="accordion-collapse collapse"
            :class="{ show: index === 0 }"
            :aria-labelledby="'heading' + index"
            data-bs-parent="#ordersAccordion">
            <div class="accordion-body">
              <ul class="list-group">
                <li
                  class="list-group-item d-flex justify-content-between align-items-center"
                  v-for="item in order.productsOrdered"
                  :key="item.productId"
                >
                  Product ID: {{ item.productId }}
                  <span>
                    Qty: {{ item.quantity }} |
                    Subtotal: ₱{{ item.subtotal.toLocaleString() }}
                  </span>
                </li>
              </ul>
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
import { useGlobalStore } from '../stores/global'
import { Notyf } from 'notyf'

const API_BASE_URL = import.meta.env.VITE_JOB_TRACKER_API

const globalStore = useGlobalStore()
const notyf = new Notyf()

const orders = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await axios.get(`${API_BASE_URL}/orders/my-orders`, {
      headers: {
        Authorization: `Bearer ${globalStore.user.token}`
      }
    })
    orders.value = res.data.orders
  } catch (err) {
    const msg = err.response?.data?.message || 'Failed to load orders.'
    notyf.error(msg)
  } finally {
    loading.value = false
  }
})
</script>
