<script setup lang="ts">
import { cn } from "@/lib/utils";
import { getLocale, localizeHref } from "@/paraglide/runtime";
import { m } from "@/paraglide/messages";

const props = defineProps<{
  class?: string;
  alt?: string;
}>();

const locale = getLocale();
let iconPath;
if (locale === "ru") {
  iconPath = "/ru_logo.png";
} else {
  iconPath = "/en_logo.png";
}
</script>
<template>
  <a
    :href="localizeHref('/')"
    :class="
      cn(
        'h-12 md:h-14 w-auto max-w-[280px] rounded-md relative block focus shrink-0',
        props.class,
      )
    "
  >
    <img class="h-full w-auto object-contain" :src="iconPath" :alt="m.logo_alt()" />
  </a>
</template>
