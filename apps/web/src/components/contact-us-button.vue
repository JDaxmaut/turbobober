<script setup lang="ts">
import { dialogStore } from "@/composables/dialogStore";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: string;
}>();
</script>

<template>
  <Button @click="dialogStore.open" :class="cn('wrap-break-word', props.class)">
    <slot />
  </Button>
</template>
