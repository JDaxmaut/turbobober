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
            :href="localizeHref('/about')"
            :class="cn(navigationMenuTriggerStyle())"
          >
            О нас
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="text-xl [&>_svg]:size-5">
          <a
            :href="localizeHref('/about')"
            :class="cn(navigationMenuTriggerStyle())"
          >
						Наши направления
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
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="text-xl [&>_svg]:size-5">
          <a
            :href="localizeHref('/contacts')"
            :class="cn(navigationMenuTriggerStyle())"
          >
            Отзывы
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</template>
