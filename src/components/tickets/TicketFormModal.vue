<template>
  <Modal :is-open="isOpen" @close="handleClose" :title="ticket ? 'Edit Ticket' : 'Create Ticket'">
    <form @submit="handleSubmit" class="space-y-4">
      <Input
        id="title"
        label="Title"
        v-model="title"
        required
      />
      <div>
        <label for="description" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Description
        </label>
        <textarea
          id="description"
          v-model="description"
          rows="4"
          class="mt-1 block w-full shadow-sm sm:text-sm rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-indigo-500 focus:border-indigo-500 border px-3 py-2 text-gray-900 dark:text-gray-100"
        />
      </div>
      <Select
        id="status"
        label="Status"
        v-model="status"
        :options="statusOptions"
        required
      />
      <div class="pt-4 flex justify-end space-x-2">
        <Button type="button" variant="secondary" @click="handleClose">Cancel</Button>
        <Button type="submit">{{ ticket ? 'Save Changes' : 'Create Ticket' }}</Button>
      </div>
    </form>
  </Modal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { Ticket, TicketStatus } from '../../types';
import Modal from '../ui/Modal.vue';
import Input from '../ui/Input.vue';
import Select from '../ui/Select.vue';
import Button from '../ui/Button.vue';

interface Props {
  isOpen: boolean;
  ticket: Ticket | null;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  close: [];
  submit: [data: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>];
}>();

const title = ref('');
const description = ref('');
const status = ref<TicketStatus>(TicketStatus.Open);

const statusOptions = [
  { value: TicketStatus.Open, label: 'Open' },
  { value: TicketStatus.InProgress, label: 'In Progress' },
  { value: TicketStatus.Closed, label: 'Closed' },
];

watch(() => props.ticket, (newTicket) => {
  if (newTicket) {
    title.value = newTicket.title;
    description.value = newTicket.description || '';
    status.value = newTicket.status;
  } else {
    title.value = '';
    description.value = '';
    status.value = TicketStatus.Open;
  }
}, { immediate: true });

watch(() => props.isOpen, (isOpen) => {
  if (!isOpen) {
    title.value = '';
    description.value = '';
    status.value = TicketStatus.Open;
  }
});

const handleClose = () => {
  emit('close');
};

const handleSubmit = (e: Event) => {
  e.preventDefault();
  if (!title.value.trim()) return;
  
  emit('submit', {
    title: title.value,
    description: description.value,
    status: status.value,
  });
};
</script>
