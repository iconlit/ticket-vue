<template>
  <div class="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
    <Header />
    <main class="flex-grow">
      <Container class="py-8">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
              Welcome back, {{ authStore.user?.email }}!
            </h1>
            <p class="mt-1 text-lg text-gray-600 dark:text-gray-400">
              Here's a snapshot of your support activity.
            </p>
          </div>
          <router-link to="/tickets" class="mt-4 sm:mt-0 flex-shrink-0">
            <Button>Create New Ticket</Button>
          </router-link>
        </div>

        <div v-if="loading" class="text-center py-10">Loading dashboard...</div>
        <div v-else class="space-y-8">
          <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              v-for="card in dashboardCards"
              :key="card.title"
              :title="card.title"
              :value="card.value"
            >
              <template #icon>
                <div :class="card.iconBgClass">
                  <component :is="card.icon" class="h-8 w-8 text-white" />
                </div>
              </template>
            </StatsCard>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card class="lg:col-span-2">
              <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Ticket Status Distribution
              </h2>
              <PieChart :data="pieChartData" />
            </Card>

            <Card>
              <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Recent Activity
              </h2>
              <ul v-if="recentTickets.length > 0" class="space-y-4">
                <li
                  v-for="ticket in recentTickets"
                  :key="ticket.id"
                  class="border-b border-gray-200 dark:border-gray-700 pb-3 last:border-b-0 last:pb-0"
                >
                  <p class="font-semibold truncate text-gray-800 dark:text-gray-200">
                    {{ ticket.title }}
                  </p>
                  <div class="flex justify-between items-center mt-1">
                    <StatusTag :status="ticket.status" />
                    <span class="text-sm text-gray-500 dark:text-gray-400">
                      {{ formatRelativeTime(ticket.updatedAt) }}
                    </span>
                  </div>
                </li>
              </ul>
              <div v-else class="text-center py-10 text-gray-500 dark:text-gray-400">
                No recent activity.
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, h } from 'vue';
import { getTickets } from '../../services/ticketService';
import { Ticket, TicketStatus } from '../../types';
import { useAuthStore } from '../../stores/authStore';
import Header from '../../components/layout/Header.vue';
import Footer from '../../components/layout/Footer.vue';
import Container from '../../components/layout/Container.vue';
import Card from '../../components/ui/Card.vue';
import Button from '../../components/ui/Button.vue';
import StatusTag from '../../components/ui/StatusTag.vue';
import PieChart from '../../components/dashboard/PieChart.vue';
import StatsCard from '../../components/dashboard/StatsCard.vue';

const authStore = useAuthStore();
const loading = ref(true);
const stats = ref({
  total: 0,
  open: 0,
  inProgress: 0,
  closed: 0,
});
const recentTickets = ref<Ticket[]>([]);

const formatRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
};

const ClipboardIcon = () => h('svg', {
  class: 'h-8 w-8 text-white',
  xmlns: 'http://www.w3.org/2000/svg',
  fill: 'none',
  viewBox: '0 0 24 24',
  stroke: 'currentColor'
}, [
  h('path', {
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'stroke-width': 2,
    d: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01'
  })
]);

const InfoIcon = () => h('svg', {
  class: 'h-8 w-8 text-white',
  xmlns: 'http://www.w3.org/2000/svg',
  fill: 'none',
  viewBox: '0 0 24 24',
  stroke: 'currentColor'
}, [
  h('path', {
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'stroke-width': 2,
    d: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
  })
]);

const RefreshIcon = () => h('svg', {
  class: 'h-8 w-8 text-white',
  xmlns: 'http://www.w3.org/2000/svg',
  fill: 'none',
  viewBox: '0 0 24 24',
  'stroke-width': 2,
  stroke: 'currentColor'
}, [
  h('path', {
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    d: 'M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0l3.181-3.183m-4.991-2.691V5.006h-4.992a8.25 8.25 0 01-11.667 0c0 0 0 0 0 0l-3.182 3.182'
  })
]);

const CheckIcon = () => h('svg', {
  class: 'h-8 w-8 text-white',
  xmlns: 'http://www.w3.org/2000/svg',
  fill: 'none',
  viewBox: '0 0 24 24',
  stroke: 'currentColor'
}, [
  h('path', {
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'stroke-width': 2,
    d: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
  })
]);

const dashboardCards = computed(() => [
  {
    title: 'Total Tickets',
    value: stats.value.total,
    icon: ClipboardIcon,
    iconBgClass: 'p-3 rounded-md bg-indigo-500'
  },
  {
    title: 'Open Tickets',
    value: stats.value.open,
    icon: InfoIcon,
    iconBgClass: 'p-3 rounded-md bg-green-500'
  },
  {
    title: 'In Progress',
    value: stats.value.inProgress,
    icon: RefreshIcon,
    iconBgClass: 'p-3 rounded-md bg-amber-500'
  },
  {
    title: 'Resolved Tickets',
    value: stats.value.closed,
    icon: CheckIcon,
    iconBgClass: 'p-3 rounded-md bg-gray-500'
  }
]);

const pieChartData = computed(() => [
  { label: 'Open', value: stats.value.open, color: '#10B981' },
  { label: 'In Progress', value: stats.value.inProgress, color: '#F59E0B' },
  { label: 'Closed', value: stats.value.closed, color: '#6B7280' }
]);

onMounted(async () => {
  try {
    const tickets = await getTickets();
    
    const total = tickets.length;
    const open = tickets.filter((t) => t.status === TicketStatus.Open).length;
    const inProgress = tickets.filter((t) => t.status === TicketStatus.InProgress).length;
    const closed = tickets.filter((t) => t.status === TicketStatus.Closed).length;
    stats.value = { total, open, inProgress, closed };

    const sortedTickets = [...tickets].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
    recentTickets.value = sortedTickets.slice(0, 5);
  } catch (error) {
    console.error('Failed to fetch dashboard data', error);
  } finally {
    loading.value = false;
  }
});
</script>
