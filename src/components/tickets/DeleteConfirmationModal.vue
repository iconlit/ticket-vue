<template>
  <Modal :is-open="isOpen" @close="emit('close')" title="Confirm Deletion">
    <div class="text-gray-700 dark:text-gray-300">
      <p>Are you sure you want to delete the ticket titled "{{ ticketTitle }}"?</p>
      <p class="mt-2 font-semibold">This action cannot be undone.</p>
    </div>
    <div class="mt-6 flex justify-end space-x-2">
      <Button variant="secondary" @click="emit('close')">
        Cancel
      </Button>
      <Button variant="danger" @click="emit('confirm')">
        Delete
      </Button>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import Modal from '../ui/Modal.vue';
import Button from '../ui/Button.vue';

interface Props {
  isOpen: boolean;
  ticketTitle: string;
}

defineProps<Props>();

const emit = defineEmits<{
  close: [];
  confirm: [];
}>();
</script>
