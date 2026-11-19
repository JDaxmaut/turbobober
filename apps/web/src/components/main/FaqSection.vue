<script setup lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ContactUsButton from "../contact-us-button.vue";
import { Card } from "@/components/ui/card";
import { m } from "@/paraglide/messages";

const faq = [
  { question: m.faq_q1(), answer: m.faq_a1() },
  { question: m.faq_q2(), answer: m.faq_a2() },
  { question: m.faq_q3(), answer: m.faq_a3() },
  { question: m.faq_q4(), answer: m.faq_a4() },
  { question: m.faq_q5(), answer: m.faq_a5() },
  { question: m.faq_q6(), answer: m.faq_a6() },
  { question: m.faq_q7(), answer: m.faq_a7() },
  { question: m.faq_q8(), answer: m.faq_a8() },
  { question: m.faq_q9(), answer: m.faq_a9() },
  { question: m.faq_q10(), answer: m.faq_a10() },
  { question: m.faq_q11(), answer: m.faq_a11() },
  { question: m.faq_q12(), answer: m.faq_a12() },
  { question: m.faq_q13(), answer: m.faq_a13() },
  { question: m.faq_q14(), answer: m.faq_a14() },
  { question: m.faq_q15(), answer: m.faq_a15() },
  { question: m.faq_q16(), answer: m.faq_a16() },
  { question: m.faq_q17(), answer: m.faq_a17() },
  { question: m.faq_q18(), answer: m.faq_a18() },
  { question: m.faq_q19(), answer: m.faq_a19() },
  { question: m.faq_q20(), answer: m.faq_a20() },
  { question: m.faq_q21(), answer: m.faq_a21() },
  { question: m.faq_q22(), answer: m.faq_a22() },
  { question: m.faq_q23(), answer: m.faq_a23() },
  { question: m.faq_q24(), answer: m.faq_a24() },
  { question: m.faq_q25(), answer: m.faq_a25() },
  { question: m.faq_q26(), answer: m.faq_a26() },
  { question: m.faq_q27(), answer: m.faq_a27() },
  { question: m.faq_q28(), answer: m.faq_a28() },
  { question: m.faq_q29(), answer: m.faq_a29() },
  { question: m.faq_q30(), answer: m.faq_a30() },
  { question: m.faq_q31(), answer: m.faq_a31() },
];

const size = Math.ceil(faq.length / 3);

const col1 = faq.slice(0, size);
const col2 = faq.slice(size, size * 2);
const col3 = faq.slice(size * 2);
</script>

<template>
  <section class="container mx-auto" aria-labelledby="how-to-heading">
    <Card
      class="bg-bg-front px-2 py-8 lg:p-8 rounded-md lg:space-y-12 space-y-8 text-center z-10"
    >
      <div>
        <h2 id="how-to-heading" class="text-center">{{ m.faq_title() }}</h2>
      </div>
      <div class="grid lg:grid-cols-3 gap-4">
        <Accordion
          type="single"
          collapsible
          defaultValue="col1-item-0"
          class="[&_button]:text-xl [&_p]:text-xl [&_p]:text-start space-y-4"
        >
          <AccordionItem
            v-for="(item, index) in col1"
            :value="`col1-item-${index}`"
          >
            <AccordionTrigger class="font-base">{{ item.question }}</AccordionTrigger>
            <AccordionContent class="flex flex-col gap-4 text-balance px-2">
              <p class="whitespace-pre-line">
                {{ item.answer }}
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion
          type="single"
          collapsible
          class="[&_button]:text-xl [&_p]:text-xl [&_p]:text-start space-y-4"
        >
          <AccordionItem
            v-for="(item, index) in col2"
            :value="`col2-item-${index}`"
          >
            <AccordionTrigger>{{ item.question }}</AccordionTrigger>
            <AccordionContent class="flex flex-col gap-4 text-balance px-2">
              <p>
                {{ item.answer }}
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion
          type="single"
          collapsible
          class="[&_button]:text-xl [&_p]:text-xl [&_p]:text-start space-y-4"
        >
          <AccordionItem
            v-for="(item, index) in col3"
            :value="`col3-item-${index}`"
          >
            <AccordionTrigger>{{ item.question }}</AccordionTrigger>
            <AccordionContent class="flex flex-col gap-4 text-balance px-2">
              <p>
                {{ item.answer }}
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div>
        <ContactUsButton class="page-button !text-lg" client:load>
          {{ m.faq_cta() }}
        </ContactUsButton>
      </div>
    </Card>
  </section>
</template>
