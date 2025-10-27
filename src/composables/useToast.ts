import { useToastStore } from '../stores/toastStore';

export function useToast() {
  const toastStore = useToastStore();
  return {
    addToast: toastStore.addToast,
  };
}
