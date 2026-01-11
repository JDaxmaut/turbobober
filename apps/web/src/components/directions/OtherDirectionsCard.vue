<script lang="ts" setup>
import { Card } from "@/components/ui/card";
import { m } from "@/paraglide/messages";

const directions = [
  m.other_direction_cardiology(),
  m.other_direction_neurology(),
  m.other_direction_orthopedics(),
  m.other_direction_otolaryngology(),
  m.other_direction_oncology(),
  m.other_direction_rehabilitation(),
  m.other_direction_reproductive_medicine(),
  m.other_direction_migraine_center(),
  m.other_direction_surgery(),
  m.other_direction_urology_and_andrology(),
  m.other_direction_pediatric_neurology(),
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
