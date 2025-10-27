<template>
  <div :class="['bg-white dark:bg-gray-800 rounded-lg shadow p-6', className]">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
interface Props {
  className?: string;
}

withDefaults(defineProps<Props>(), {
  className: '',
});
</script>
