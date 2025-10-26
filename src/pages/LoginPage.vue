<template>
  <div class="container-fluid">
    <h1 class="my-5 pt-3 text-dark text-center">Login Page</h1>
    <div class="row d-flex justify-content-center">
      <div class="col-md-5 border rounded-3 mx-auto p-5">
        <form @submit.prevent="handleSubmit">
          <div class="mb-3">
            <label for="emailInput" class="form-label">Email Address</label>
            <input type="email" class="form-control" id="emailInput" v-model="email" />
          </div>
          <div class="mb-3">
            <label for="passwordInput" class="form-label">Password</label>
            <input type="password" class="form-control" id="passwordInput" v-model="password" />
          </div>
          <div class="d-grid mt-5">
            <button type="submit" class="btn btn-primary btn-block" :disabled="!isEnabled">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { watch, ref } from 'vue';
import { Notyf } from 'notyf';
import { useRouter } from 'vue-router';
import { useGlobalStore } from '../stores/global';
import api from '../api';

const store = useGlobalStore(); 

const email = ref('');
const password = ref('');
const isEnabled = ref(false);

const notyf = new Notyf();
const router = useRouter();

watch([email, password], ([newEmail, newPassword]) => {
  isEnabled.value = newEmail !== '' && newPassword !== '';
});

async function handleSubmit() {
  try {
    const res = await api.post('/users/login', {
      email: email.value,
      password: password.value
    });

    if (res?.data?.access) {
      const token = res.data.access;
      const isAdmin = res.data.user?.isAdmin || false;

      store.setUser(token, isAdmin);

      notyf.success("Login Successful");

      email.value = '';
      password.value = '';

      router.push({ path: isAdmin ? '/admin' : '/products' });
    } else {
      notyf.error("Login failed. No token returned.");
    }

  } catch (err) {
    const status = err?.response?.status;

    if ([400, 401, 404].includes(status)) {
      notyf.error(err.response?.data?.message || "Invalid credentials.");
    } else {
      console.error("Login error:", err);
      notyf.error("Login failed. Please contact administrator.");
    }
  }
}
</script>