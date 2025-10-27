<template>
  <header class="bg-white dark:bg-gray-800 shadow">
    <Container>
      <nav class="flex justify-between items-center h-16">
        <router-link to="/" class="text-xl font-bold text-blue-600">
          TicketApp
        </router-link>
        <div class="flex gap-4">
          <template v-if="authStore.isAuthenticated">
            <router-link
              to="/dashboard"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              Dashboard
            </router-link>
            <router-link
              to="/tickets"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              Tickets
            </router-link>
            <button
              @click="handleLogout"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              Logout
            </button>
          </template>
          <template v-else>
            <router-link
              to="/auth/login"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              Login
            </router-link>
            <router-link
              to="/auth/signup"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              Signup
            </router-link>
          </template>
        </div>
      </nav>
    </Container>
  </header>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/authStore';
import Container from './Container.vue';

const authStore = useAuthStore();
const router = useRouter();

const handleLogout = () => {
  authStore.logout();
  router.push('/');
};
</script>
