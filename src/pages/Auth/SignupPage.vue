<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <router-link to="/" class="flex items-center text-sm text-indigo-600 hover:text-indigo-500 w-fit mx-auto mb-4 group">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </router-link>
        <h2 class="text-center text-3xl font-extrabold text-gray-900 dark:text-white">
          Create a new account
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
          Or
          <router-link to="/auth/login" class="font-medium text-indigo-600 hover:text-indigo-500">
            sign in to your existing account
          </router-link>
        </p>
      </div>
      <form class="mt-8 space-y-6" @submit="handleSubmit">
        <div class="rounded-md shadow-sm space-y-4">
          <Input
            id="email"
            label="Email address"
            type="email"
            v-model="email"
            required
          />
          <Input
            id="password"
            label="Password"
            type="password"
            v-model="password"
            required
          />
          <Input
            id="confirmPassword"
            label="Confirm Password"
            type="password"
            v-model="confirmPassword"
            required
          />
          <p v-if="error" class="text-red-500 text-sm">{{ error }}</p>
        </div>

        <div>
          <Button type="submit" :disabled="isLoading" class-name="w-full">
            Create Account
          </Button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '../../composables/useAuth';
import { useToast } from '../../composables/useToast';
import Input from '../../components/ui/Input.vue';
import Button from '../../components/ui/Button.vue';

const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const error = ref('');
const isLoading = ref(false);

const authStore = useAuth();
const { addToast } = useToast();
const router = useRouter();

const handleSubmit = async (e: Event) => {
  e.preventDefault();
  error.value = '';
  
  if (!email.value || !password.value || !confirmPassword.value) {
    error.value = 'Please fill in all fields';
    return;
  }

  if (password.value.length < 6) {
    error.value = 'Password must be at least 6 characters';
    return;
  }

  if (password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match';
    return;
  }

  isLoading.value = true;
  try {
    await authStore.signup(email.value, password.value);
    addToast('Signup successful!', 'success');
    router.push('/dashboard');
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
    addToast(errorMessage, 'error');
    error.value = errorMessage;
  } finally {
    isLoading.value = false;
  }
};
</script>
