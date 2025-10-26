import { defineStore } from 'pinia';
import { reactive } from 'vue';
import axios from 'axios';
import api from '../api';

export const useGlobalStore = defineStore('global', {
  state: () => ({
    user: {
      token: localStorage.getItem('token') || '',
      isAdmin: JSON.parse(localStorage.getItem('isAdmin')) || false,
      isLoading: false,
    },
  }),
  actions: {
    setUser(token, isAdmin) {
      this.user.token = token;
      this.user.isAdmin = isAdmin;
      localStorage.setItem('token', token);
      localStorage.setItem('isAdmin', JSON.stringify(isAdmin));
    },
    clearUser() {
      this.user.token = '';
      this.user.isAdmin = false;
      localStorage.removeItem('token');
      localStorage.removeItem('isAdmin');
    },
    logout() {
      this.clearUser();
    },
  },
});