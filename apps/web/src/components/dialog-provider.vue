<script setup lang="ts">
import { dialogStore } from "@/composables/dialogStore";
import { Dialog, DialogContent } from "@/components/ui/dialog";
</script>

<template>
  <slot />
  <Dialog v-model:open="dialogStore.isOpen.value">
    <DialogContent>
			hi hi
		</DialogContent>
  </Dialog>
</template>
