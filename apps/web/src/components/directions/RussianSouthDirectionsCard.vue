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

const russianDirections = [
  // {
  //   title: m.russia_direction_resort_title(),
  //   options: [
  //     m.russia_direction_resort_option1(),
  //     m.russia_direction_resort_option2(),
  //     m.russia_direction_resort_option3(),
  //     m.russia_direction_resort_option4(),
  //     m.russia_direction_resort_option5(),
  //     m.russia_direction_resort_option6(),
  //     m.russia_direction_resort_option7(),
  //     m.russia_direction_resort_option8(),
  //     m.russia_direction_resort_option9(),
  //   ],
  // },
  {
    title: m.russia_direction_rehab_title(),
    options: [
      m.russia_direction_rehab_option1(),
      m.russia_direction_rehab_option2(),
      m.russia_direction_rehab_option3(),
      m.russia_direction_rehab_option4(),
      m.russia_direction_rehab_option5(),
      m.russia_direction_rehab_option6(),
      m.russia_direction_rehab_option7(),
    ],
  },
];
</script>

<template>
  <Card class="p-4">
    <Accordion type="single" collapsible class="divide-primary/20">
      <AccordionItem
        v-for="(direction, index) in russianDirections"
        :value="`item-${index + 1}`"
        :key="direction.title"
        class=""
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
  </Card>
</template>
