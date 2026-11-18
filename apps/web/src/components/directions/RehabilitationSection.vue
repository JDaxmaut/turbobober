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

const msg = (key: string) =>
  (m as unknown as Record<string, () => string>)[key]();

const directionOptionCounts = [9, 7, 8, 8, 5, 6, 6, 6, 7, 6];
const rehabDirections = directionOptionCounts.map((count, i) => ({
  title: msg(`rehab_direction${i + 1}_title`),
  options: Array.from({ length: count }, (_, j) =>
    msg(`rehab_direction${i + 1}_option${j + 1}`),
  ),
}));

const techOptionCounts = [4, 8, 7, 6];
const rehabTechnologies = techOptionCounts.map((count, i) => ({
  title: msg(`rehab_tech${i + 1}_title`),
  options: Array.from({ length: count }, (_, j) =>
    msg(`rehab_tech${i + 1}_option${j + 1}`),
  ),
}));
</script>

<template>
  <div class="w-full space-y-8 mt-4 lg:mt-6">
    <Card class="p-4 lg:p-6">
      <h4 class="text-2xl px-2 pt-2 pb-4">
        {{ m.rehab_directions_title() }}
      </h4>
      <Accordion
        type="single"
        collapsible
        default-value="item-1"
        class="divide-primary/20"
      >
        <AccordionItem
          v-for="(direction, index) in rehabDirections"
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
            <ul
              class="p-4 pl-8 list-disc list-outside text-base text-muted-foreground"
            >
              <li v-for="option in direction.options" :key="option">
                {{ option }}
              </li>
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div class="mt-6 pt-4 border-t border-primary/20">
        <Accordion
          type="single"
          collapsible
          class="divide-primary/20"
        >
          <AccordionItem
            v-for="(tech, index) in rehabTechnologies"
            :value="`tech-${index + 1}`"
            :key="tech.title"
          >
            <AccordionTrigger
              class="font-normal flex flex-row gap-4 items-center justify-start text-xl"
            >
              <div class="p-2 rounded-md bg-primary/10">
                <SquarePlus class="text-primary/70" aria-hidden="true" />
              </div>
              <span>{{ tech.title }}</span>
            </AccordionTrigger>

            <AccordionContent>
              <ul
                class="p-4 pl-8 list-disc list-outside text-base text-muted-foreground"
              >
                <li v-for="option in tech.options" :key="option">
                  {{ option }}
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <p class="p-4 text-base text-muted-foreground">
          {{ m.rehab_tech_note() }}
        </p>
      </div>
    </Card>
  </div>
</template>
