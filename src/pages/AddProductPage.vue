<template>
  <div class="container my-5" style="max-width: 500px">
    <h1 class="text-center">Add New Product</h1>
    <form @submit.prevent="handleSubmit" enctype="multipart/form-data">
      <div class="mb-3">
        <label for="productNameInput" class="form-label">Product Name</label>
        <input type="text" class="form-control" id="productNameInput" v-model="name" />
      </div>
      <div class="mb-3">
        <label for="productDescription" class="form-label">Description</label>
        <textarea class="form-control" id="productDescription" v-model="description" rows="5"></textarea>
      </div>
      <div class="mb-3">
        <label for="productPrice" class="form-label">Price</label>
        <input type="number" class="form-control" id="productPrice" v-model="price" />
      </div>
      <div class="mb-3">
        <label for="productImage" class="form-label">Image URL</label>
        <input type="text" class="form-control" id="productImage" v-model="image" placeholder="https://example.com/image.jpg" />
      </div>
      <button type="submit" class="btn btn-primary" v-if="isEnabled">Add Product</button>
      <button type="submit" class="btn btn-danger" disabled v-else>Add Product</button>
    </form>
  </div>
</template>

<script setup>
import { ref, watch, onBeforeMount } from 'vue'
import { Notyf } from 'notyf'
import { useRouter } from 'vue-router'
import { useGlobalStore } from '../stores/global'
import api from '../api'

const notyf = new Notyf()
const router = useRouter()
const { user } = useGlobalStore()

const name = ref('')
const description = ref('')
const price = ref(0)
const imageFile = ref(null)
const isEnabled = ref(false)
const image = ref("") // new

const handleFileChange = (e) => {
  imageFile.value = e.target.files[0]
}

const handleSubmit = async () => {
  const product = {
    name: name.value,
    description: description.value,
    price: price.value,
    image: image.value,
  };

  try {
    const response = await api.post("/products", product);
    if (response.status === 201) {
      notyf.success(response.data.message);
      router.push({ path: "/products" });
    } else {
      notyf.error(response.data.message);
    }
  } catch (error) {
    console.error("Submit Error:", error.response?.data || error);
    const errorMessage = error.response?.data?.message || "Error adding product. Please contact administrator.";
    notyf.error(errorMessage);
  }
};

watch([name, description, price, image], (values) => {
  isEnabled.value = values.every((input) => input !== "" && input !== 0);
});
</script>
