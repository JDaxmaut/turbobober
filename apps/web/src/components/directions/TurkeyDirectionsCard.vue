<script lang="ts" setup>
import { Card } from "@/components/ui/card";
import { SquarePlus } from "lucide-vue-next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const turkeyDirections = [
  {
    title: "Стоматология",
    options: [
      "Имплантация зубов (классическая, одномоментная)",
      "All-on-4 / All-on-6",
      "Цифровое протезирование (CAD/CAM)",
      "Коронки и мосты (цирконий, E-max)",
      "Виниры",
      "Синус-лифтинг и костная пластика",
      "Лечение каналов под микроскопом",
      "Полная реабилитация полости рта",
    ],
  },
	{
		title: "Эстетическая, пластическая и реконструктивная хирургия",
		options: [
			"3D ринопластика",
			"Абдоминопластика",
			"Увеличение груди:",
			"Мастопексия",
			"Блефаропластика",
			"Липосакция",
		],
	},
  {
    title: "Пересадка волос",
    options: [
      "FUE",
      "DHI",
      "Sapphire FUE",
      "Пересадка бороды и усов",
      "Пересадка бровей",
      "PRP-терапия",
      "Мезотерапия кожи головы",
      "Программы восстановления волос",
    ],
  },
  {
    title: "Офтальмология",
    options: [
      "LASIK",
      "Femto LASIK",
      "SMILE",
      "ReLEx SMILE",
      "Замена хрусталика (IOL)",
      "Лечение катаракты",
      "Комплексная диагностика зрения",
      "Послеоперационное наблюдение",
    ],
  },
  {
    title: "Пластическая хирургия",
    options: [
      "Ринопластика",
      "Блефаропластика",
      "Маммопластика",
      "Абдоминопластика",
      "Липосакция",
      "Липофилинг",
      "Подтяжка лица и тела",
      "Реконструктивная хирургия",
    ],
  },
  {
    title: "Репродуктивная медицина",
    options: [
      "ЭКО (IVF)",
      "ICSI / IMSI",
      "PGT",
      "Криоконсервация",
      "Донорские программы",
      "Диагностика бесплодия",
    ],
  },
  {
    title: "Урология и андрология",
    options: [
      "Классический метод экстракорпорального оплодотворения ЭКО",
      "ICSI / IMSI PICSI",
      "Замораживание спермы, яйцеклеток и эмбрионов",
      "Микро-TESE",
      "Биопсия яичка",
      "Лечение мужского бесплодия",
      "Лечение эректильной дисфункции",
      "Диагностика гормональных нарушений",
    ],
  },
  {
    title: "Ортопедия и травматология",
    options: [
      "Эндопротезирование суставов",
      "Артроскопия",
      "Лечение позвоночника",
      "Реабилитация после травм",
    ],
  },
  {
    title: "Неврология",
    options: [
      "МРТ и КТ",
      "ЭНМГ",
      "Медикаментозная терапия",
      "Лечение хронических болей",
      "Второе медицинское мнение",
    ],
  },
  {
    title: "Детская неврология и восстановление",
    options: [
      "Неврологическая диагностика детей",
      "Реабилитационные программы",
      "Физиотерапия",
      "Эрготерапия",
      "Логопедическая коррекция",
    ],
  },
  {
    title: "Кардиология",
    options: [
      "ЭКГ",
      "Холтер",
      "Эхокардиография",
      "Нагрузочные тесты",
      "КТ и МРТ сердца",
      "Медикаментозное лечение",
    ],
  },
  {
    title: "Диагностика и чекапы",
    options: [
      "Комплексные обследования",
      "Лабораторные анализы",
      "УЗИ",
      "МРТ / КТ",
      "Онкоскрининг",
      "Индивидуальные программы",
    ],
  },
	{
		title: "Бариатрическая хирургия",
		options: [
			"Желудочное шунтирование",
			"Рукавная хирургия желудка",
			"Мини-желудочное шунтирование"
		]
	}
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
        <AccordionTrigger class="font-normal flex flex-row gap-4 items-center justify-start text-xl">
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
