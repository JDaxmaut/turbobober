<script setup lang="ts">
import { Card } from "@/components/ui/card";
const { name, date_created, heading, text } = defineProps<{
  name: string;
  date_created: string;
  heading: string;
  text: string;
}>();
</script>

<template>
  <Card class="pt-0 rounded-md h-full">
    <div
      class="relative h-[400px] w-full rounded-md overflow-hidden bg-green-300"
    ></div>
    <div class="p-4 space-y-2">
      <div class="flex items-center justify-between text-lg">
        <h3 class="text-lg font-normal">{{ name }}</h3>
        <span>{{ date_created }}</span>
      </div>
      <p class="text-xl font-bold text-text-dark">{{ heading }}</p>
      <p class="text-lg line-clamp-3">{{ text }}</p>
    </div>
  </Card>
</template>
