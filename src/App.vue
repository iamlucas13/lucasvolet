<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { RouterView } from 'vue-router'

import SiteFooter from '@/components/layout/SiteFooter.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import { useSiteContent } from '@/composables/useSiteContent'
import { useSitePreferences } from '@/composables/useSitePreferences'

const { content } = useSiteContent()
const { theme, locale, changeLocale, initializeSitePreferences, toggleTheme } = useSitePreferences()
const currentYear = computed(() => new Date().getFullYear())
const footerText = computed(() => content.value.footer.replace('{year}', String(currentYear.value)))

onMounted(() => {
  initializeSitePreferences()
})
</script>

<template>
  <a href="#main-content" class="skip-link">
    {{ content.skipToContent }}
  </a>

  <div class="relative overflow-hidden bg-[var(--page-bg)] text-[var(--text-primary)]">
    <div class="pointer-events-none absolute inset-0 opacity-75" aria-hidden="true">
      <div class="absolute left-[-12rem] top-[-8rem] h-80 w-80 rounded-full bg-amber-400/20 blur-3xl dark:bg-cyan-400/14"></div>
      <div class="absolute right-[-8rem] top-40 h-96 w-96 rounded-full bg-sky-400/18 blur-3xl dark:bg-indigo-500/16"></div>
      <div class="absolute bottom-0 left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 rounded-full bg-emerald-300/16 blur-3xl dark:bg-emerald-400/10"></div>
      <div class="grid-pattern absolute inset-0"></div>
    </div>

    <div class="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 pb-10 pt-5 sm:px-8 lg:px-12">
      <SiteHeader
        :content="content"
        :locale="locale"
        :theme="theme"
        @change-locale="changeLocale"
        @toggle-theme="toggleTheme"
      />

      <main id="main-content" class="flex-1">
        <RouterView />
      </main>

      <SiteFooter :footer-text="footerText" />
    </div>
  </div>
</template>
