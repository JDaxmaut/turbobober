<script lang="ts" setup>
import { Card } from "@/components/ui/card";
import { m } from "@/paraglide/messages";

const directions = [
  "Кардиология",
  "Неврология",
  "Ортопедия и травматология",
  "Оториноларингология",
  "Онкология",
  "Реабилитация",
  "Репродуктивная медицина",
  "Центр лечения мигрени",
  "Хирургия",
  "Урология и андрология",
  "Детская неврология и восстановление",
];
const middle = Math.ceil(directions.length / 2);

const left = directions.slice(0, middle);
const right = directions.slice(middle);
</script>

<template>
  <Card class="p-4 flex flex-col lg:flex-row gap-2 lg:gap-4 bg-bg *:flex-1">
    <ul class="space-y-2">
      <li v-for="direction in left" :key="direction">
        {{ direction }}
      </li>
    </ul>
    <ul class="space-y-2">
      <li v-for="direction in right" :key="direction">
        {{ direction }}
      </li>
    </ul>
  </Card>
</template>
