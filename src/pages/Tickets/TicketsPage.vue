<template>
  <div class="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
    <Header />
    <main class="flex-grow">
      <Container class="py-8">
        <div class="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
            Ticket Management
          </h1>
          <div class="flex items-center gap-2">
            <div class="relative flex-grow">
              <span class="absolute inset-y-0 left-0 flex items-center pl-3">
                <svg class="w-5 h-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search tickets..."
                v-model="searchTerm"
                class="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <select
              v-model="statusFilter"
              class="block w-full md:w-auto pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200"
            >
              <option v-for="option in statusOptions" :key="option.value" :value="option.value">
                {{ option.label }}
              </option>
            </select>
            <Button @click="handleCreate" class-name="hidden sm:inline-flex">
              Create Ticket
            </Button>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead class="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Title
                  </th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Last Updated
                  </th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Created
                  </th>
                  <th scope="col" class="relative px-6 py-3">
                    <span class="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                <tr v-if="loading">
                  <td colspan="5" class="text-center py-10">
                    Loading tickets...
                  </td>
                </tr>
                <template v-else-if="filteredTickets.length > 0">
                  <tr
                    v-for="ticket in filteredTickets"
                    :key="ticket.id"
                    class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150"
                  >
                    <td class="px-6 py-4 whitespace-nowrap">
                      <div class="text-sm font-medium text-gray-900 dark:text-white">
                        {{ ticket.title }}
                      </div>
                      <div class="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                        {{ ticket.description }}
                      </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <StatusTag :status="ticket.status" />
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {{ formatRelativeTime(ticket.updatedAt) }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {{ formatAbsoluteDate(ticket.createdAt) }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                      <button
                        @click="handleEdit(ticket)"
                        class="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-200"
                      >
                        Edit
                      </button>
                      <button
                        @click="handleDelete(ticket)"
                        class="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-200"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                </template>
                <tr v-else>
                  <td colspan="5" class="text-center py-16">
                    <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    </svg>
                    <h3 class="mt-2 text-sm font-medium text-gray-900 dark:text-white">
                      {{ tickets.length > 0 ? 'No matching tickets' : 'No tickets yet' }}
                    </h3>
                    <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {{ tickets.length > 0 ? 'Try adjusting your search or filter.' : 'Get started by creating a new ticket.' }}
                    </p>
                    <div v-if="tickets.length === 0" class="mt-6">
                      <Button @click="handleCreate">Create Ticket</Button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </main>
    <Footer />

    <TicketFormModal
      :is-open="isFormModalOpen"
      @close="isFormModalOpen = false"
      @submit="handleFormSubmit"
      :ticket="selectedTicket"
    />

    <DeleteConfirmationModal
      :is-open="isDeleteModalOpen"
      @close="isDeleteModalOpen = false"
      @confirm="handleDeleteConfirm"
      :ticket-title="selectedTicket?.title || ''"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { getTickets, createTicket, updateTicket, deleteTicket as deleteTicketService } from '../../services/ticketService';
import { Ticket, TicketStatus } from '../../types';
import { useToast } from '../../composables/useToast';
import Header from '../../components/layout/Header.vue';
import Footer from '../../components/layout/Footer.vue';
import Container from '../../components/layout/Container.vue';
import Button from '../../components/ui/Button.vue';
import StatusTag from '../../components/ui/StatusTag.vue';
import TicketFormModal from '../../components/tickets/TicketFormModal.vue';
import DeleteConfirmationModal from '../../components/tickets/DeleteConfirmationModal.vue';

const tickets = ref<Ticket[]>([]);
const loading = ref(true);
const isFormModalOpen = ref(false);
const isDeleteModalOpen = ref(false);
const selectedTicket = ref<Ticket | null>(null);
const searchTerm = ref('');
const statusFilter = ref('all');
const { addToast } = useToast();

const formatRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

const formatAbsoluteDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const statusOptions = [
  { value: 'all', label: 'All Statuses' },
  { value: TicketStatus.Open, label: 'Open' },
  { value: TicketStatus.InProgress, label: 'In Progress' },
  { value: TicketStatus.Closed, label: 'Closed' },
];

const filteredTickets = computed(() => {
  return tickets.value
    .filter(
      (ticket) =>
        ticket.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
        ticket.description?.toLowerCase().includes(searchTerm.value.toLowerCase())
    )
    .filter(
      (ticket) => statusFilter.value === 'all' || ticket.status === statusFilter.value
    );
});

const fetchTickets = async () => {
  loading.value = true;
  try {
    const data = await getTickets();
    const sortedData = data.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
    tickets.value = sortedData;
  } catch (error) {
    addToast('Failed to load tickets.', 'error');
  } finally {
    loading.value = false;
  }
};

const handleCreate = () => {
  selectedTicket.value = null;
  isFormModalOpen.value = true;
};

const handleEdit = (ticket: Ticket) => {
  selectedTicket.value = ticket;
  isFormModalOpen.value = true;
};

const handleDelete = (ticket: Ticket) => {
  selectedTicket.value = ticket;
  isDeleteModalOpen.value = true;
};

const handleFormSubmit = async (formData: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    if (selectedTicket.value) {
      await updateTicket(selectedTicket.value.id, formData);
      addToast('Ticket updated successfully!', 'success');
    } else {
      await createTicket(formData);
      addToast('Ticket created successfully!', 'success');
    }
    isFormModalOpen.value = false;
    fetchTickets();
  } catch (error) {
    addToast(
      `Failed to ${selectedTicket.value ? 'update' : 'create'} ticket.`,
      'error'
    );
  }
};

const handleDeleteConfirm = async () => {
  if (!selectedTicket.value) return;
  try {
    await deleteTicketService(selectedTicket.value.id);
    addToast('Ticket deleted successfully!', 'success');
    isDeleteModalOpen.value = false;
    fetchTickets();
  } catch (error) {
    addToast('Failed to delete ticket.', 'error');
  }
};

onMounted(() => {
  fetchTickets();
});
</script>
