<script setup lang="ts">
import { locales, getLocale, setLocale, baseLocale } from "@/paraglide/runtime";
import { m } from "@/paraglide/messages";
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

const localeLabels: Record<Locale, string> = {
  ru: m.locale_ru_label({}, { locale: "ru" }),
  en: m.locale_en_label({}, { locale: "en" }),
};

const getLocaleLabel = (value: Locale): string => localeLabels[value];
</script>

<template>
  <Select
		:class="className"
    :default-value="getLocale()"
    @update:model-value="(v) => changeLocale(v as Locale)"
  >
    <SelectTrigger>
      <SelectValue>
        <Globe class="size-4" aria-hidden="true" />
        <template v-if="locale === 'ru'">{{ getLocaleLabel("ru") }}</template>
        <template v-if="locale === 'en'">{{ getLocaleLabel("en") }}</template>
      </SelectValue>
    </SelectTrigger>
    <SelectContent>
      <SelectItem
        v-for="locale in locales"
        :key="String(locale)"
        :value="locale"
      >
        {{ getLocaleLabel(locale as Locale) }}
      </SelectItem>
    </SelectContent>
  </Select>
</template>
