<script lang="ts" setup>
import { Card } from "@/components/ui/card";
import { SquarePlus } from "lucide-vue-next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { m } from "@/paraglide/messages";

const cellDirections = [
  { title: m.cell_direction1_title(), desc: m.cell_direction1_desc() },
  { title: m.cell_direction2_title(), desc: m.cell_direction2_desc() },
  { title: m.cell_direction3_title(), desc: m.cell_direction3_desc() },
  { title: m.cell_direction4_title(), desc: m.cell_direction4_desc() },
  { title: m.cell_direction5_title(), desc: m.cell_direction5_desc() },
  { title: m.cell_direction6_title(), desc: m.cell_direction6_desc() },
];
</script>

<template>
  <div class="w-full space-y-8 mt-4 lg:mt-6">
    <Card class="p-4 lg:p-6">
      <h4 class="text-2xl px-2 pt-2 pb-4">
        {{ m.cell_directions_title() }}
      </h4>
      <Accordion
        type="single"
        collapsible
        default-value="item-1"
        class="divide-primary/20"
      >
        <AccordionItem
          v-for="(direction, index) in cellDirections"
          :value="`item-${index + 1}`"
          :key="direction.title"
        >
          <AccordionTrigger
            class="font-normal flex flex-row gap-4 items-center justify-start text-xl"
          >
            <div class="p-2 rounded-md bg-primary/10">
              <SquarePlus class="text-primary/70" aria-hidden="true" />
            </div>
            <span>{{ direction.title }}</span>
          </AccordionTrigger>

          <AccordionContent>
            <p class="p-4 text-base text-muted-foreground">
              {{ direction.desc }}
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  </div>
</template>
