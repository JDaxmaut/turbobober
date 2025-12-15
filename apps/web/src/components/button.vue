<script setup lang="ts">
import { setLocale } from "@/paraglide/runtime";

const { locale, title } = defineProps<{ locale: string, title: string }>();
</script>

<template>
	<button @click="setLocale(locale as 'de')">{{ title }}</button>
</template>
