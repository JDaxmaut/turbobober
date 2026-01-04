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
import { m } from "@/paraglide/messages";
</script>

<template>
  <slot />
  <Dialog v-model:open="dialogStore.isOpen.value">
    <DialogContent id="feedback-dialog">
      <DialogHeader>
        <DialogTitle>{{ m.feedback_dialog_title() }}</DialogTitle>
        <DialogDescription>
          {{ m.feedback_dialog_description() }}
        </DialogDescription>
      </DialogHeader>
      <FeedbackRequestForm />
    </DialogContent>
  </Dialog>
</template>
