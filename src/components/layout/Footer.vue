<template>
  <footer class="bg-gray-100 dark:bg-gray-800 mt-8 py-6">
    <Container>
      <p class="text-center text-gray-600 dark:text-gray-400">
        © {{ currentYear }} TicketApp. All rights reserved.
      </p>
    </Container>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import Container from './Container.vue';

const currentYear = computed(() => new Date().getFullYear());
</script>
