<script setup lang="ts">
import { Menu, Phone } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import ContactUsButton from "@/components/contact-us-button.vue";
import LocaleSwitcher from "@/components/locale-switcher.vue";
import { localizeHref } from "@/paraglide/runtime";
import { m } from "@/paraglide/messages";
import { ref } from "vue";
import Logo from "@/components/logo.vue";

const isOpen = ref(false);

const closeSheet = () => {
  isOpen.value = false;
};
</script>

<template>
  <div class="xl:hidden">
    <Sheet v-model:open="isOpen">
      <SheetTrigger as-child>
        <Button
          variant="ghost"
          size="icon"
          class="fixed right-4 top-4 z-50 bg-transparent hover:bg-transparent"
        >
          <Menu class="size-5" aria-hidden="true" />
          <span class="sr-only">{{ m.mobile_menu_open_label() }}</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" class="pt-12">
        <SheetHeader>
          <SheetTitle class="sr-only">
            {{ m.mobile_menu_title() }}
          </SheetTitle>
          <SheetDescription class="sr-only">
            {{ m.mobile_menu_description() }}
          </SheetDescription>
          <Logo />
        </SheetHeader>
        <nav
          class="flex flex-col gap-4 px-2 text-lg"
          :aria-label="m.nav_main_label()"
        >
          <a
            :href="localizeHref('/#format')"
            class="font-medium"
            @click="closeSheet"
          >
            {{ m.nav_format() }}
          </a>
          <div class="flex flex-col gap-3">
            <span class="font-medium">{{ m.nav_countries() }}</span>
            <div class="flex flex-col gap-3 border-l-2 border-primary/20 pl-4">
              <a
                :href="localizeHref('/china')"
                class="text-text-muted"
                @click="closeSheet"
              >
                {{ m.country_china_name() }}
              </a>
              <a
                :href="localizeHref('/turkey')"
                class="text-text-muted"
                @click="closeSheet"
              >
                {{ m.country_turkey_name() }}
              </a>
              <a
                :href="localizeHref('/south-korea')"
                class="text-text-muted"
                @click="closeSheet"
              >
                {{ m.country_korea_name() }}
              </a>
            </div>
          </div>
          <a
            :href="localizeHref('/#pricing')"
            class="font-medium"
            @click="closeSheet"
          >
            {{ m.nav_pricing() }}
          </a>
          <a
            :href="localizeHref('/contacts')"
            class="font-medium"
            @click="closeSheet"
          >
            {{ m.nav_contacts() }}
          </a>
        </nav>
        <div class="mt-6 flex flex-col gap-3 px-2">
          <ContactUsButton class="w-full justify-center" @click="closeSheet">
            <Phone class="stroke-text-light mr-1" aria-hidden="true" />
            {{ m.contact_button() }}
          </ContactUsButton>
          <LocaleSwitcher className="w-full" />
        </div>
      </SheetContent>
    </Sheet>
  </div>
</template>
