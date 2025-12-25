import { ref } from 'vue';

export const dialogStore = {
  isOpen: ref(false),
  open: () => { dialogStore.isOpen.value = true },
  close: () => { dialogStore.isOpen.value = false },
  toggle: () => { dialogStore.isOpen.value = !dialogStore.isOpen.value },
};
