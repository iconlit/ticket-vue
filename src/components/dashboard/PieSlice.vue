<template>
  <circle v-if="angle === 360" cx="50" cy="50" r="40" :fill="slice.color" />
  <path v-else :d="pathData" :fill="slice.color" />
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface PieChartData {
  value: number;
  label: string;
  color: string;
}

interface Props {
  slice: PieChartData;
  total: number;
  startAngle: number;
}

const props = defineProps<Props>();

const angle = computed(() => (props.slice.value / props.total) * 360);
const endAngle = computed(() => props.startAngle + angle.value);

const getCoordinatesForAngle = (angleInDegrees: number) => {
  const angleInRadians = (angleInDegrees - 90) * (Math.PI / 180);
  return [
    50 + 40 * Math.cos(angleInRadians),
    50 + 40 * Math.sin(angleInRadians),
  ];
};

const pathData = computed(() => {
  const [startX, startY] = getCoordinatesForAngle(props.startAngle);
  const [endX, endY] = getCoordinatesForAngle(endAngle.value);
  const largeArcFlag = angle.value > 180 ? 1 : 0;

  return [
    `M 50 50`,
    `L ${startX} ${startY}`,
    `A 40 40 0 ${largeArcFlag} 1 ${endX} ${endY}`,
    `Z`,
  ].join(' ');
});
</script>
