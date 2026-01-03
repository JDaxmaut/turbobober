<script setup lang="ts">
import { locales, getLocale, setLocale, baseLocale } from "@/paraglide/runtime";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Globe } from "lucide-vue-next";

const { className } = defineProps<{ className?: string }>();

type Locale = (typeof locales)[number];

function changeLocale(locale: Locale | null): void {
  if (!locale) {
    setLocale(baseLocale);
    return;
  }
  setLocale(locale);
}

const locale = getLocale();
</script>

<template>
  <Select
		:class="className"
    :default-value="getLocale()"
    @update:model-value="(v) => changeLocale(v as Locale)"
  >
    <SelectTrigger>
      <SelectValue>
        <Globe class="size-4" />
				<template v-if="locale === 'ru'">Русский</template>
				<template v-if="locale === 'en'">English</template>
      </SelectValue>
    </SelectTrigger>
    <SelectContent>
      <SelectItem
        v-for="locale in locales"
        :key="String(locale)"
        :value="locale"
      >
				<template v-if="locale === 'ru'">Русский</template>
				<template v-if="locale === 'en'">English</template>
      </SelectItem>
    </SelectContent>
  </Select>
</template>
