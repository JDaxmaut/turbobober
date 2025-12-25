<script setup lang="ts">
import {
	Item,
	ItemContent,
	ItemMedia,
	ItemTitle,
} from "@/components/ui/item";

const { title, } = defineProps<{
	title: string;
}>();

</script>

<template>

	<Item variant='muted' size='sm'>
		<ItemMedia>
			<slot />
		</ItemMedia>
		<ItemContent>
			<ItemTitle>{{ title }}</ItemTitle>
		</ItemContent>
	</Item>
</template>

