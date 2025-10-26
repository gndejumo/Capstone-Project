<template>
  <div class="col-12 col-md-6 col-lg-4 mb-4">
    <div class="card h-100 shadow-sm">
      <img
        :src="product.image || `https://placehold.co/600x400/63c3ff/ffffff?font=raleway&text=${encodeURIComponent(product.name)}`"
        class="card-img-top"
        :alt="product.name"
        style="height: 200px; object-fit: cover;"
      />
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">{{ product.name }}</h5>
        <p class="card-text mb-1"><strong>Price:</strong> ₱{{ product.price.toLocaleString() }}</p>
        <p class="card-text mb-1"><strong>Subtotal:</strong> ₱{{ subtotal.toLocaleString() }}</p>

        <div class="d-flex align-items-center justify-content-between mt-3">
          <div class="btn-group">
            <button class="btn btn-outline-secondary btn-sm" @click="updateQty(quantity - 1)" :disabled="quantity <= 1">−</button>
            <span class="btn btn-light btn-sm disabled">{{ quantity }}</span>
            <button class="btn btn-outline-secondary btn-sm" @click="updateQty(quantity + 1)">+</button>
          </div>
          <button class="btn btn-danger btn-sm" @click="$emit('remove-item')">
            <i class="bi bi-trash"></i> Remove
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  product: Object,
  quantity: Number,
  subtotal: Number
})

const emit = defineEmits(['update-quantity', 'remove-item'])

function updateQty(newQty) {
  if (newQty > 0) emit('update-quantity', newQty)
}
</script>
