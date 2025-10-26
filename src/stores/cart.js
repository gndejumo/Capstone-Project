import { defineStore } from 'pinia'
import axios from 'axios'
import { useGlobalStore } from './global'

const API_BASE_URL = import.meta.env.VITE_JOB_TRACKER_API

export const useCartStore = defineStore('cart', {
  state: () => ({
    cart: null,
  }),

  actions: {
    async fetchCart() {
      try {
        const token = useGlobalStore().user.token
        const res = await axios.get(`${API_BASE_URL}/cart/get-cart`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        this.cart = res.data.cart
      } catch (err) {
        console.error('❌ Failed to fetch cart:', err)
      }
    },

    async addToCart(product, quantity = 1) {
      try {
        const token = useGlobalStore().user.token
        const res = await axios.post(`${API_BASE_URL}/cart/add-to-cart`, {
          productId: product._id,
          price: product.price,
          quantity: quantity
        }, {
          headers: { Authorization: `Bearer ${token}` }
        })
        this.cart = res.data.cart
      } catch (err) {
        console.error('❌ Failed to add to cart:', err)
      }
    },

    async updateQuantity(productId, newQuantity) {
      try {
        const token = useGlobalStore().user.token
        const res = await axios.patch(`${API_BASE_URL}/cart/update-cart-quantity`, {
          productId,
          newQuantity
        }, {
          headers: { Authorization: `Bearer ${token}` }
        })
        this.cart = res.data.updatedCart
      } catch (err) {
        console.error('❌ Failed to update quantity:', err)
      }
    },

    async removeFromCart(productId) {
      try {
        const token = useGlobalStore().user.token
        const res = await axios.patch(
          `${API_BASE_URL}/cart/${productId}/remove-from-cart`, 
          {},
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        this.cart = res.data.cart;
      } catch (err) {
        console.error('❌ Failed to remove item:', err);
      }
    },

    async clearCart() {
      try {
        const token = useGlobalStore().user.token
        const res = await axios.put(`${API_BASE_URL}/cart/clear-cart`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        this.cart = res.data.cart;
      } catch (err) {
        console.error('❌ Failed to clear cart:', err);
      }
    }
  }  
}) 
