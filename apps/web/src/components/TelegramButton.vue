<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-vue-next";

const { href, label } = defineProps<{
	href: string;
	label: string;
}>();
</script>

<template>
  <Button as-child class="py-8 text-xl">
    <a :href="href" target="_blank">
      {{ label }}
      <ExternalLink class="size-5" aria-hidden="true" />
    </a>
  </Button>
</template>
