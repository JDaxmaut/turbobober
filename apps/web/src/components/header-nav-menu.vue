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
</script>

<template>
  <NavigationMenu :class="cn(props.class)">
    <NavigationMenuList class="gap-4">
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="text-xl [&>_svg]:size-5">
          <a
            :href="localizeHref('/#format')"
            :class="cn(navigationMenuTriggerStyle())"
          >
            {{ m.nav_format() }}
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="text-xl [&>_svg]:size-5">
          <a
            :href="localizeHref('/#directions')"
            :class="cn(navigationMenuTriggerStyle())"
          >
            {{ m.nav_directions() }}
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="text-xl [&>_svg]:size-5">
          <a
            :href="localizeHref('/#pricing')"
            :class="cn(navigationMenuTriggerStyle())"
          >
            {{ m.nav_pricing() }}
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink as-child class="text-xl [&>_svg]:size-5">
          <a
            :href="localizeHref('/contacts')"
            :class="cn(navigationMenuTriggerStyle())"
          >
            {{ m.nav_contacts() }}
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</template>
