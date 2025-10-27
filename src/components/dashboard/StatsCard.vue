<template>
  <Card>
    <div class="flex items-center">
      <div class="flex-shrink-0">
        <slot name="icon"></slot>
      </div>
      <div class="ml-5 w-0 flex-1">
        <dl>
          <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
            {{ title }}
          </dt>
          <dd class="text-3xl font-bold text-gray-900 dark:text-white">
            {{ value }}
          </dd>
        </dl>
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
import Card from '../ui/Card.vue';

interface Props {
  title: string;
  value: number;
}

defineProps<Props>();
</script>
