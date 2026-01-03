<script lang="ts" setup>
import { Card } from "@/components/ui/card";
import { SquarePlus } from "lucide-vue-next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const russianDirections = [
  {
    title: "Санаторно-курортное лечение",
    options: [
      "Сердечно-сосудистое здоровье",
      "Заболевания опорно-двигательного аппарата",
      "Нервная система и психоэмоциональное восстановление",
      "Органы дыхания",
      "Эндокринология и метаболизм",
      "Репродуктивное здоровье",
      "Дерматология и эстетическое восстановление кожи",
      "Заболевания желудочно-кишечного тракта",
      "Реабилитация и восстановительная медицина",
    ],
  },
  {
    title: "Восстановительная медицина",
    options: [
      "Органы дыхания",
      "Опорно-двигательный аппарат",
      "Нервная система",
      "Сердечно-сосудистая система",
      "Пищеварительная система",
      "Кожные заболевания",
      "Эндокринная система",
    ],
  },
];
</script>

<template>
  <Card class="p-4">
    <Accordion
      type="single"
      collapsible
      class="divide-primary/20"
    >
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
            <SquarePlus class="text-primary/70" />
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
