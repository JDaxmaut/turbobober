<script setup lang="ts">
import { dialogStore } from "@/composables/dialogStore";
import FeedbackRequestForm from "@/components/feedbackRequest/FeedbackRequestForm.vue";
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogScrollContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { m } from "@/paraglide/messages";
</script>

<template>
  <slot />
  <Dialog v-model:open="dialogStore.isOpen.value">
    <DialogScrollContent id="feedback-dialog">
      <DialogHeader>
        <DialogTitle>{{ m.feedback_dialog_title() }}</DialogTitle>
        <DialogDescription>
          {{ m.feedback_dialog_description() }}
        </DialogDescription>
      </DialogHeader>
      <FeedbackRequestForm />
    </DialogScrollContent>
  </Dialog>
</template>
