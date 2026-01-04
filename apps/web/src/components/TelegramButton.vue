<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-vue-next";
</script>

<template>
  <Button as-child class="py-8 text-xl">
    <a href="https://t.me/medagentour" target="_blank">
      Перейти в Telegram
      <ExternalLink class="size-5" />
    </a>
  </Button>
</template>
