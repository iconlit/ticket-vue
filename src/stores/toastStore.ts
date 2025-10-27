import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { ToastMessage } from '../types';

export const useToastStore = defineStore('toast', () => {
  const toasts = ref<ToastMessage[]>([]);
  let nextId = 0;

  const addToast = (message: string, type: 'success' | 'error' = 'success') => {
    const id = nextId++;
    const toast: ToastMessage = { id, message, type };
    toasts.value.push(toast);

    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id: number) => {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  };

  return {
    toasts,
    addToast,
    removeToast,
  };
});
