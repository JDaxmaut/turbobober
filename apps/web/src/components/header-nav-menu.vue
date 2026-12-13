<script setup lang="ts">
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { localizeHref } from "@/paraglide/runtime";
import { m } from "@/paraglide/messages";

const props = defineProps<{
  class?: string;
}>();

// Страницы стран живут в выпадающем меню, чтобы не занимать место в хедере.
// text-lg! у пунктов нужен, чтобы перебить text-sm из базового NavigationMenuLink.
const countries = [
  {
    href: "/china",
    name: m.country_china_name(),
    desc: m.country_china_nav_desc(),
  },
  {
    href: "/turkey",
    name: m.country_turkey_name(),
    desc: m.country_turkey_nav_desc(),
  },
  {
    href: "/south-korea",
    name: m.country_korea_name(),
    desc: m.country_korea_nav_desc(),
  },
];
</script>

<template>
  <NavigationMenu :class="cn(props.class)">
    <NavigationMenuList class="gap-1">
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="[&>_svg]:size-5">
          <a
            :href="localizeHref('/#format')"
            :class="cn(navigationMenuTriggerStyle(), 'px-2 text-lg!')"
          >
            {{ m.nav_format() }}
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger class="px-2 text-lg [&_svg]:size-4">
          {{ m.nav_countries() }}
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul class="grid w-[300px] gap-1 p-2 md:w-[360px]">
            <li v-for="country in countries" :key="country.href">
              <NavigationMenuLink as-child>
                <a :href="localizeHref(country.href)">
                  <span class="text-base font-medium text-text-dark">
                    {{ country.name }}
                  </span>
                  <span class="text-sm text-muted-foreground">
                    {{ country.desc }}
                  </span>
                </a>
              </NavigationMenuLink>
            </li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="[&>_svg]:size-5">
          <a
            :href="localizeHref('/#pricing')"
            :class="cn(navigationMenuTriggerStyle(), 'px-2 text-lg!')"
          >
            {{ m.nav_pricing() }}
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="[&>_svg]:size-5">
          <a
            :href="localizeHref('/contacts')"
            :class="cn(navigationMenuTriggerStyle(), 'px-2 text-lg!')"
          >
            {{ m.nav_contacts() }}
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</template>
