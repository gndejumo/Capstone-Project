<template>
  <div class="container py-5">
    <h1 class="text-center mb-4">My Cart</h1>

    <div v-if="!cart?.cartItems?.length" class="alert alert-info text-center">
      Your cart is empty.
    </div>

    <div v-else>
      <div class="row">
        <template v-for="item in cart.cartItems" :key="item.productId">
          <CartItem
            v-if="productMap[item.productId]"
            :product="productMap[item.productId]"
            :quantity="item.quantity"
            :subtotal="item.subtotal"
            @update-quantity="newQty => changeQty(item.productId, newQty)"
            @remove-item="() => removeItem(item.productId)"
          />
        </template>
      </div>

      <div class="text-end mt-4">
        <h4>Total: ₱{{ cart.totalPrice.toLocaleString() }}</h4>
        <button class="btn btn-success mt-3 me-2" @click="checkout">Checkout</button>
        <button class="btn btn-warning mt-3" @click="clearCart">Clear Cart</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { useCartStore } from '../stores/cart'
import { useGlobalStore } from '../stores/global'
import CartItem from '../components/CartItem.vue'
import { Notyf } from 'notyf'
import 'notyf/notyf.min.css'

const router = useRouter()
const cartStore = useCartStore()
const globalStore = useGlobalStore()
const cart = computed(() => cartStore.cart ?? { cartItems: [], totalPrice: 0 })
const productMap = reactive({})
const notyf = new Notyf()

async function fetchProducts() {
  try {
    const res = await axios.get(`${import.meta.env.VITE_JOB_TRACKER_API}/products/active`)
    res.data.forEach(product => {
      productMap[product._id] = product
    })
  } catch (err) {
    console.error(' Failed to fetch products:', err)
    notyf.error('Failed to load products.')
  }
}

onMounted(async () => {
  await cartStore.fetchCart()
  await fetchProducts()
})

async function changeQty(productId, newQty) {
  if (newQty < 1) return
  await cartStore.updateQuantity(productId, newQty)
  notyf.success('Quantity updated.')
}

async function removeItem(productId) {
  await cartStore.removeFromCart(productId)
  notyf.success('Item removed from cart.')
}

async function clearCart() {
  await cartStore.clearCart()
  notyf.success('Cart cleared.')
}

async function checkout() {
  try {
    const token = globalStore.user.token;
    const res = await axios.post(
  `${import.meta.env.VITE_JOB_TRACKER_API}/orders/checkout`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    notyf.success(res.data.message || 'Order placed successfully!');
    await cartStore.fetchCart();

    router.push('/orders');

  } catch (err) {
    const msg = err.response?.data?.message || 'Checkout failed.';
    notyf.error(msg);
    console.error(' Checkout error:', err);
  }
}

</script>
