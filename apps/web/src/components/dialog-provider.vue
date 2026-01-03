<script setup lang="ts">
import { dialogStore } from "@/composables/dialogStore";
import FeedbackRequestForm from "@/components/feedbackRequest/FeedbackRequestForm.vue";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
</script>

<template>
  <slot />
  <Dialog v-model:open="dialogStore.isOpen.value">
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Оставьте заявку</DialogTitle>
        <DialogDescription>
          Вы можете оставить заявку на проведение собеседования или подать ваш
          отзыв.
        </DialogDescription>
      </DialogHeader>
      <FeedbackRequestForm />
    </DialogContent>
  </Dialog>
</template>
