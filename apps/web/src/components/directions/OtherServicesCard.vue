<script lang="ts" setup>
import { Card } from "@/components/ui/card";
import { m } from "@/paraglide/messages";

const otherDirections = [
  m.other_direction_second_opinion(),
  m.other_direction_cost_estimate(),
  m.other_direction_consultations(),
  m.other_direction_ambulance(),
  m.other_direction_hotels(),
  m.other_direction_transfer(),
  m.other_direction_multilingual_staff(),
  m.other_direction_translate_docs(),
  m.other_direction_hospital_support(),
  m.other_direction_interpreter(),
  m.other_direction_other_services(),
];

const middle = Math.ceil(otherDirections.length / 2);
const left = otherDirections.slice(0, middle);
const right = otherDirections.slice(middle);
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
