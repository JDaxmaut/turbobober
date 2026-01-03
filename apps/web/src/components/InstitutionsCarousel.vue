<script setup lang="ts">
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import AutoScroll from "embla-carousel-auto-scroll";
import { m } from "@/paraglide/messages";
</script>

<template>
  <Carousel
    class="w-full overflow-hidden"
    :opts="{
      loop: true,
      align: 'start',
      containScroll: false,
    }"
    :plugins="[
			AutoScroll({
				speed: 0.5,
				startDelay: 1000,
				stopOnMouseEnter: true,
				stopOnInteraction: false,
			}),
    ]"
  >
    <CarouselContent class="flex gap-2">
      <CarouselItem v-for="i in 25" :key="i" class="basis-auto shrink-0">
        <div
          class="w-64 h-48 flex items-center justify-center bg-green-300 rounded-md"
        >
          {{ m.institution_label({ index: i }) }}
        </div>
      </CarouselItem>
    </CarouselContent>
  </Carousel>
</template>
