<template>
  <div class="container text-center mt-5">
    <h1 class="mb-3">Welcome to Xelor!</h1>
    
    <h5 class="text-muted mb-4 fst-italic">A Wrist Above the Rest</h5>

    <p class="mb-4">Explore timeless designs crafted for every moment.</p>

    <div class="d-flex justify-content-center gap-3">
      <router-link to="/products" class="btn btn-primary">
        View Products
      </router-link>
    </div>
  </div>
</template>

<script setup>

</script>

<style scoped>
.container {
  max-width: 600px;
}
</style>
