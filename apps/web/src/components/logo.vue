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
        'max-h-20 rounded-md relative block focus',
        locale === 'ru' ? 'w-27' : 'w-22',
        props.class,
      )
    "
  >
    <img class="object-contain" :src="iconPath" :alt="m.logo_alt()" />
  </a>
</template>
