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

const turkeyDirections = [
  {
    title: m.turkey_direction_dentistry_title(),
    options: [
      m.turkey_direction_dentistry_option1(),
      m.turkey_direction_dentistry_option2(),
      m.turkey_direction_dentistry_option3(),
      m.turkey_direction_dentistry_option4(),
      m.turkey_direction_dentistry_option5(),
      m.turkey_direction_dentistry_option6(),
      m.turkey_direction_dentistry_option7(),
      m.turkey_direction_dentistry_option8(),
    ],
  },
  {
    title: m.turkey_direction_aesthetic_title(),
    options: [
      m.turkey_direction_aesthetic_option1(),
      m.turkey_direction_aesthetic_option2(),
      m.turkey_direction_aesthetic_option3(),
      m.turkey_direction_aesthetic_option4(),
      m.turkey_direction_aesthetic_option5(),
      m.turkey_direction_aesthetic_option6(),
    ],
  },
  {
    title: m.turkey_direction_hair_title(),
    options: [
      m.turkey_direction_hair_option1(),
      m.turkey_direction_hair_option2(),
      m.turkey_direction_hair_option3(),
      m.turkey_direction_hair_option4(),
      m.turkey_direction_hair_option5(),
      m.turkey_direction_hair_option6(),
      m.turkey_direction_hair_option7(),
      m.turkey_direction_hair_option8(),
    ],
  },
  {
    title: m.turkey_direction_ophthalmology_title(),
    options: [
      m.turkey_direction_ophthalmology_option1(),
      m.turkey_direction_ophthalmology_option2(),
      m.turkey_direction_ophthalmology_option3(),
      m.turkey_direction_ophthalmology_option4(),
      m.turkey_direction_ophthalmology_option5(),
      m.turkey_direction_ophthalmology_option6(),
      m.turkey_direction_ophthalmology_option7(),
      m.turkey_direction_ophthalmology_option8(),
    ],
  },
  {
    title: m.turkey_direction_plastic_title(),
    options: [
      m.turkey_direction_plastic_option1(),
      m.turkey_direction_plastic_option2(),
      m.turkey_direction_plastic_option3(),
      m.turkey_direction_plastic_option4(),
      m.turkey_direction_plastic_option5(),
      m.turkey_direction_plastic_option6(),
      m.turkey_direction_plastic_option7(),
      m.turkey_direction_plastic_option8(),
    ],
  },
  {
    title: m.turkey_direction_reproductive_title(),
    options: [
      m.turkey_direction_reproductive_option1(),
      m.turkey_direction_reproductive_option2(),
      m.turkey_direction_reproductive_option3(),
      m.turkey_direction_reproductive_option4(),
      m.turkey_direction_reproductive_option5(),
      m.turkey_direction_reproductive_option6(),
    ],
  },
  {
    title: m.turkey_direction_urology_title(),
    options: [
      m.turkey_direction_urology_option1(),
      m.turkey_direction_urology_option2(),
      m.turkey_direction_urology_option3(),
      m.turkey_direction_urology_option4(),
      m.turkey_direction_urology_option5(),
      m.turkey_direction_urology_option6(),
      m.turkey_direction_urology_option7(),
      m.turkey_direction_urology_option8(),
    ],
  },
  {
    title: m.turkey_direction_orthopedics_title(),
    options: [
      m.turkey_direction_orthopedics_option1(),
      m.turkey_direction_orthopedics_option2(),
      m.turkey_direction_orthopedics_option3(),
      m.turkey_direction_orthopedics_option4(),
    ],
  },
  {
    title: m.turkey_direction_neurology_title(),
    options: [
      m.turkey_direction_neurology_option1(),
      m.turkey_direction_neurology_option2(),
      m.turkey_direction_neurology_option3(),
      m.turkey_direction_neurology_option4(),
      m.turkey_direction_neurology_option5(),
    ],
  },
  {
    title: m.turkey_direction_pediatric_title(),
    options: [
      m.turkey_direction_pediatric_option1(),
      m.turkey_direction_pediatric_option2(),
      m.turkey_direction_pediatric_option3(),
      m.turkey_direction_pediatric_option4(),
      m.turkey_direction_pediatric_option5(),
    ],
  },
  {
    title: m.turkey_direction_cardiology_title(),
    options: [
      m.turkey_direction_cardiology_option1(),
      m.turkey_direction_cardiology_option2(),
      m.turkey_direction_cardiology_option3(),
      m.turkey_direction_cardiology_option4(),
      m.turkey_direction_cardiology_option5(),
      m.turkey_direction_cardiology_option6(),
    ],
  },
  {
    title: m.turkey_direction_diagnostics_title(),
    options: [
      m.turkey_direction_diagnostics_option1(),
      m.turkey_direction_diagnostics_option2(),
      m.turkey_direction_diagnostics_option3(),
      m.turkey_direction_diagnostics_option4(),
      m.turkey_direction_diagnostics_option5(),
      m.turkey_direction_diagnostics_option6(),
    ],
  },
  {
    title: m.turkey_direction_bariatric_title(),
    options: [
      m.turkey_direction_bariatric_option1(),
      m.turkey_direction_bariatric_option2(),
      m.turkey_direction_bariatric_option3(),
    ],
  },
  {
    title: m.turkey_direction_oncology_title(),
    options: [
      m.turkey_direction_oncology_option1(),
      m.turkey_direction_oncology_option2(),
      m.turkey_direction_oncology_option3(),
      m.turkey_direction_oncology_option4(),
      m.turkey_direction_oncology_option5(),
      m.turkey_direction_oncology_option6(),
      m.turkey_direction_oncology_option7(),
      m.turkey_direction_oncology_option8(),
    ],
  },
];
</script>

<template>
  <Card class="p-4">
    <Accordion
      type="single"
      collapsible
      default-value="item-1"
      class="divide-primary/20"
    >
      <AccordionItem
        v-for="(direction, index) in turkeyDirections"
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
