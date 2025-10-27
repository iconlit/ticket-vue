<template>
  <div v-if="totalValue === 0" class="flex items-center justify-center h-full text-gray-500 dark:text-gray-400 py-10">
    No ticket data to display.
  </div>
  <div v-else class="flex flex-col sm:flex-row items-center justify-center gap-8">
    <div class="w-48 h-48 sm:w-56 sm:h-56 flex-shrink-0">
      <svg viewBox="0 0 100 100">
        <template v-for="(slice, index) in data" :key="slice.label">
          <PieSlice
            v-if="slice.value > 0"
            :slice="slice"
            :total="totalValue"
            :start-angle="getStartAngle(index)"
          />
        </template>
      </svg>
    </div>
    <div class="flex flex-col space-y-2">
      <div v-for="item in data" :key="item.label" class="flex items-center">
        <span
          class="w-4 h-4 rounded-full mr-2"
          :style="{ backgroundColor: item.color }"
        ></span>
        <span class="text-gray-700 dark:text-gray-300">
          {{ item.label }} ({{ item.value }})
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import PieSlice from './PieSlice.vue';

interface PieChartData {
  value: number;
  label: string;
  color: string;
}

interface Props {
  data: PieChartData[];
}

const props = defineProps<Props>();

const totalValue = computed(() => props.data.reduce((acc, item) => acc + item.value, 0));

const getStartAngle = (index: number): number => {
  let angle = 0;
  for (let i = 0; i < index; i++) {
    angle += (props.data[i].value / totalValue.value) * 360;
  }
  return angle;
};
</script>
