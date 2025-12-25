<script setup lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import ContactUsButton from "../contact-us-button.vue";
import { Card } from '@/components/ui/card'

</script>

<template>
    <section
      class="relative bg-[#d8ebf6] my-32 py-2"
      aria-labelledby="how-to-heading"
    >
      <div
        class="absolute left-0 h-[54px] w-full top-[-50px]"
        :style="{
          backgroundImage: 'url(/top-waves.svg)',
          backgroundRepeat: 'repeat-x',
          backgroundSize: '150px 54px',
        }"
      ></div>
      <div
        :style="{
          width: '100%',
          backgroundImage: 'url(/waves.svg)',
          backgroundSize: '150px 54px',
        }"
        class="flex items-start lg:items-center justify-center h-[calc(54px*17)] lg:h-[calc(54px*15)]"
      >
        <Card class="w-full lg:w-4xl bg-bg-front px-2 py-8 lg:p-8 rounded-md lg:space-y-12 space-y-8 text-center z-10">
          <div>
            <h2 id="how-to-heading" class="text-center">
              How to use the app
            </h2>
          </div>
          <div class="grid lg:grid-cols-2 gap-4">
            <Accordion
              type="single"
              collapsible
              defaultValue="item-1"
              class="[&_button]:text-xl [&_p]:text-xl [&_p]:text-start space-y-4"
            >
              <AccordionItem value="item-1">
                <AccordionTrigger>Accordion Item 1</AccordionTrigger>
                <AccordionContent class="flex flex-col gap-4 text-balance px-2">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea,
                    quidem. Laborum aut facilis optio enim.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Accordion Item 1</AccordionTrigger>
                <AccordionContent class="flex flex-col gap-4 text-balance">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea,
                    quidem. Laborum aut facilis optio enim.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Accordion Item 1</AccordionTrigger>
                <AccordionContent class="flex flex-col gap-4 text-balance">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea,
                    quidem. Laborum aut facilis optio enim.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <Accordion
              type="single"
              collapsible
              class="[&_button]:text-xl [&_p]:text-xl [&_p]:text-start space-y-4"
            >
              <AccordionItem value="item-1">
                <AccordionTrigger>Accordion Item 1</AccordionTrigger>
                <AccordionContent class="flex flex-col gap-4 text-balance">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea,
                    quidem. Laborum aut facilis optio enim.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Accordion Item 1</AccordionTrigger>
                <AccordionContent class="flex flex-col gap-4 text-balance">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea,
                    quidem. Laborum aut facilis optio enim.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Accordion Item 1</AccordionTrigger>
                <AccordionContent class="flex flex-col gap-4 text-balance">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea,
                    quidem. Laborum aut facilis optio enim.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
          <div>
						<ContactUsButton
							class="page-button"
							client:load
						>
							Остались вопросы? Свяжитесь с нами
						</ContactUsButton>
          </div>
        </Card>
      </div>
      <div
        class="absolute left-0 h-[54px] w-full bottom-[-50px]"
        :style="{
          backgroundImage: 'url(/bottom-waves.svg)',
          backgroundRepeat: 'repeat-x',
          backgroundSize: '150px 54px',
        }"
      ></div>
    </section>
</template>
