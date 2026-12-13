<script lang="ts" setup>
import { Card } from "@/components/ui/card";
import { SquarePlus } from "lucide-vue-next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type CountryDirectionItem = {
  title: string;
  description?: string;
  options?: string[];
};

defineProps<{
  items: CountryDirectionItem[];
}>();
</script>

<template>
  <Card class="p-4 lg:p-6">
    <Accordion
      type="single"
      collapsible
      class="divide-primary/20"
    >
      <AccordionItem
        v-for="(item, index) in items"
        :value="`item-${index + 1}`"
        :key="item.title"
      >
        <AccordionTrigger
          class="font-normal flex flex-row gap-4 items-center justify-start text-xl"
        >
          <div class="p-2 rounded-md bg-primary/10">
            <SquarePlus class="text-primary/70" aria-hidden="true" />
          </div>
          <span class="text-start">{{ item.title }}</span>
        </AccordionTrigger>

        <AccordionContent>
          <div class="space-y-3 p-4 pl-8">
            <p v-if="item.description" class="text-base text-muted-foreground">
              {{ item.description }}
            </p>
            <ul
              v-if="item.options?.length"
              class="list-disc list-outside pl-4 text-base text-muted-foreground"
            >
              <li v-for="option in item.options" :key="option">
                {{ option }}
              </li>
            </ul>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  </Card>
</template>
