<script setup lang="ts">
import { onMounted, ref } from "vue";
import { Button } from "@/components/ui/button";
import { m } from "@/paraglide/messages";
import { localizeHref } from "@/paraglide/runtime";

const cookieName = "cookie_consent";
const isVisible = ref(false);
const isClosing = ref(false);
const closeDurationMs = 300;

const getCookie = (name: string) => {
  if (typeof document === "undefined") {
    return null;
  }

  const match = document.cookie.match(
    new RegExp(
      `(?:^|; )${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}=([^;]*)`,
    ),
  );
  return match ? decodeURIComponent(match[1]) : null;
};

const setCookie = (name: string, value: string, maxAgeSeconds: number) => {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}; samesite=lax`;
};

const hideBanner = () => {
  isClosing.value = true;
  window.setTimeout(() => {
    isVisible.value = false;
    isClosing.value = false;
  }, closeDurationMs);
};

const acceptCookies = () => {
  console.log("cookie-consent:accept");
  setCookie(cookieName, "1", 60 * 60 * 24 * 365);
  hideBanner();
};

onMounted(() => {
  isVisible.value = !getCookie(cookieName);
});
</script>

<template>
  <div
    class="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center p-4"
  >
    <div
      v-if="isVisible"
      class="pointer-events-auto w-full max-w-3xl rounded-2xl border border-border bg-card/95 px-6 py-5 text-foreground shadow-2xl backdrop-blur"
      role="region"
      :aria-label="m.cookie_banner_label()"
      :class="[
        isClosing
          ? 'animate-out fade-out slide-out-to-bottom-4 duration-300'
          : 'animate-in fade-in slide-in-from-bottom-4 duration-300',
      ]"
    >
      <div
        class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      >
        <div class="text-lg text-foreground">
          {{ m.cookie_banner_intro() }}
          <a
            class="inline-link text-primary"
            :href="localizeHref('/user-agreement')"
          >
            {{ m.cookie_banner_consent_link() }}
          </a>
          {{ m.cookie_banner_processing_text() }}
          <a class="inline-link text-primary" :href="localizeHref('/politics')">
            {{ m.cookie_banner_personal_data_link() }}
          </a>
          {{ m.cookie_banner_suffix() }}
        </div>
        <div class="flex md:justify-end">
          <Button type="button" size="lg" @click="acceptCookies">
            {{ m.cookie_accept_button() }}
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>
