import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { signupUser, loginUser, validateSession } from '../services/authService';
import type { User } from '../types';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null);
  const token = ref<string | null>(null);
  const loading = ref(false);

  const isAuthenticated = computed(() => !!token.value && !!user.value);

  const initializeAuth = async () => {
    const storedToken = localStorage.getItem('auth_token');
    if (storedToken) {
      token.value = storedToken;
      loading.value = true;
      try {
        const validatedUser = await validateSession(storedToken);
        if (validatedUser) {
          user.value = validatedUser;
        } else {
          token.value = null;
          localStorage.removeItem('auth_token');
        }
      } catch (error) {
        token.value = null;
        localStorage.removeItem('auth_token');
      } finally {
        loading.value = false;
      }
    }
  };

  const login = async (email: string, password: string) => {
    loading.value = true;
    try {
      const response = await loginUser(email, password);
      user.value = response.user;
      token.value = response.token;
      localStorage.setItem('auth_token', response.token);
    } finally {
      loading.value = false;
    }
  };

  const signup = async (email: string, password: string) => {
    loading.value = true;
    try {
      const response = await signupUser(email, password);
      user.value = response.user;
      token.value = response.token;
      localStorage.setItem('auth_token', response.token);
    } finally {
      loading.value = false;
    }
  };

  const logout = () => {
    user.value = null;
    token.value = null;
    localStorage.removeItem('auth_token');
  };

  return {
    user,
    token,
    loading,
    isAuthenticated,
    initializeAuth,
    login,
    signup,
    logout,
  };
});
