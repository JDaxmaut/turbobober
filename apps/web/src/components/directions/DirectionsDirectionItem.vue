<script setup lang="ts">
import {
	Card,
} from "@/components/ui/card";

import { cn } from "@/lib/utils";
const { title, type } = defineProps<{
  title: string;
  type?: "horizontal" | "vertical";
}>();
</script>
<template>
  <Card :class="cn(
		'p-0 relative overflow-hidden flex items-center justify-center',
		type === 'horizontal' && 'lg:col-span-2',
		type === 'vertical' && 'lg:row-span-2',
	)">
    <div class="bg-green-300 size-full absolute top-0"></div>
    <h3 class="z-10">{{ title }}</h3>
  </Card>
</template>
