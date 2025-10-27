<template>
  <span :class="['px-2 py-1 rounded text-xs font-medium', statusClasses]">
    {{ label }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { TicketStatus } from '../../types';

interface Props {
  status: TicketStatus;
}

const props = defineProps<Props>();

const statusClasses = computed(() => {
  switch (props.status) {
    case TicketStatus.Open:
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case TicketStatus.InProgress:
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    case TicketStatus.Closed:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    default:
      return '';
  }
});

const label = computed(() => {
  switch (props.status) {
    case TicketStatus.Open:
      return 'Open';
    case TicketStatus.InProgress:
      return 'In Progress';
    case TicketStatus.Closed:
      return 'Closed';
    default:
      return props.status;
  }
});
</script>
