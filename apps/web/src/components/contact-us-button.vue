<script setup lang="ts">
import { dialogStore } from "@/composables/dialogStore";
import { Button } from "@/components/ui/button";

const props = defineProps<{
  class?: string;
}>();
</script>

<template>
  <Button @click="dialogStore.open" :class="props.class">
    <slot />
  </Button>
</template>
