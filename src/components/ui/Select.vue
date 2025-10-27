<template>
  <div class="w-full">
    <label v-if="label" :for="id" class="block text-sm font-medium mb-1">
      {{ label }}
    </label>
    <select
      :id="id"
      :value="modelValue"
      :required="required"
      :disabled="disabled"
      :class="[
        'w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500',
        'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600',
        'text-gray-900 dark:text-gray-100',
        disabled ? 'opacity-50 cursor-not-allowed' : '',
        className,
      ]"
      @change="handleChange"
    >
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
interface SelectOption {
  value: string;
  label: string;
}

interface Props {
  id?: string;
  label?: string;
  modelValue: string;
  options: SelectOption[];
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

withDefaults(defineProps<Props>(), {
  required: false,
  disabled: false,
  className: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const handleChange = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  emit('update:modelValue', target.value);
};
</script>
