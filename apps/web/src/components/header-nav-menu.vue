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
</script>

<template>
  <NavigationMenu>
    <NavigationMenuList class="gap-4">
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="text-xl [&>_svg]:size-5">
          <a
            :href="localizeHref('/#format')"
            :class="cn(navigationMenuTriggerStyle())"
          >
            Формат работы
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="text-xl [&>_svg]:size-5">
          <a
            :href="localizeHref('/#directions')"
            :class="cn(navigationMenuTriggerStyle())"
          >
						Наши направления
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="text-xl [&>_svg]:size-5">
          <a
            :href="localizeHref('/#pricing')"
            :class="cn(navigationMenuTriggerStyle())"
          >
						Прайс
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="text-xl [&>_svg]:size-5">
          <a
            :href="localizeHref('/contacts')"
            :class="cn(navigationMenuTriggerStyle())"
          >
            Контакты
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</template>
