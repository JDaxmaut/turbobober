<script setup lang="ts">
import { cn } from "@/lib/utils";
import { getLocale, localizeHref } from "@/paraglide/runtime";
import { m } from "@/paraglide/messages";

const props = defineProps<{
  class?: string;
  alt?: string;
  variant?: "full" | "mark";
}>();

const locale = getLocale();
const iconPath =
  props.variant === "mark"
    ? "/logo-mark.png"
    : locale === "ru"
      ? "/ru_logo.png"
      : "/en_logo.png";
</script>
<template>
  <a
    :href="localizeHref('/')"
    :class="
      cn(
        'relative block focus shrink-0',
        props.variant === 'mark'
          ? 'size-11 2xl:size-12'
          : 'h-12 md:h-14 w-auto max-w-[280px]',
        props.class,
      )
    "
  >
    <img
      :class="
        props.variant === 'mark'
          ? 'h-full w-full object-contain'
          : 'h-full w-auto object-contain'
      "
      :src="iconPath"
      :alt="props.alt ?? m.logo_alt()"
    />
  </a>
</template>
