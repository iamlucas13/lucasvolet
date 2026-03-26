<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ref } from 'vue'

import type { Locale, SiteContent, Theme } from '@/types/content'

defineProps<{
  content: SiteContent
  locale: Locale
  theme: Theme
}>()

const emit = defineEmits<{
  'toggle-theme': []
  'change-locale': [locale: Locale]
}>()

const isNavOpen = ref(false)

const closeNav = () => {
  isNavOpen.value = false
}
</script>

<template>
  <header class="header-shell">
    <div class="header-bar panel flex flex-col gap-4 rounded-[1.75rem] px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
      <div class="flex items-center justify-between gap-3 md:justify-start">
        <RouterLink to="/" class="inline-flex items-center gap-3">
          <div>
            <p class="font-display text-2xl tracking-[-0.03em]">Lucas VOLET</p>
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">Software & Data</p>
          </div>
        </RouterLink>

        <button
          type="button"
          class="md:hidden inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/16"
          :aria-expanded="isNavOpen"
          :aria-controls="'main-nav'"
          @click="isNavOpen = !isNavOpen"
        >
          <span aria-hidden="true">{{ isNavOpen ? '✕' : '☰' }}</span>
        </button>
      </div>

      <nav
        :id="'main-nav'"
        :aria-label="content.header.navLabel"
        class="flex-1 md:justify-center"
      >
        <div class="hidden flex-wrap items-center justify-center gap-2 md:flex">
          <a
            v-for="item in content.nav"
            :key="item.href"
            :href="item.href"
            class="rounded-full px-4 py-2 text-sm font-semibold text-[var(--text-secondary)] transition hover:bg-black/5 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] dark:hover:bg-white/8"
          >
            {{ item.label }}
          </a>
        </div>

        <div
          v-if="isNavOpen"
          class="mt-2 flex flex-col gap-2 rounded-[1rem] border border-black/5 bg-white/90 p-3 shadow-lg shadow-black/5 backdrop-blur dark:border-white/10 dark:bg-slate-900/90 dark:shadow-black/40 md:hidden"
        >
          <a
            v-for="item in content.nav"
            :key="item.href"
            :href="item.href"
            class="rounded-lg px-3 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] dark:hover:bg-white/10"
            @click="closeNav"
          >
            {{ item.label }}
          </a>
        </div>
      </nav>

      <div class="flex flex-wrap items-center gap-2 md:justify-end">
        <div class="inline-flex rounded-full border border-black/10 bg-white/70 p-1 dark:border-white/10 dark:bg-white/6" role="group" :aria-label="content.header.languageLabel">
          <button
            v-for="code in (['en', 'fr'] as const)"
            :key="code"
            type="button"
            class="interactive-lift rounded-full px-3 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
            :class="locale === code ? 'bg-[var(--text-primary)] text-[var(--page-bg)]' : 'text-[var(--text-secondary)]'"
            :aria-pressed="locale === code"
            @click="emit('change-locale', code)"
          >
            {{ code.toUpperCase() }}
          </button>
        </div>

        <button
          type="button"
          class="interactive-lift inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/16"
          :aria-label="content.header.themeToggleLabel"
          :aria-pressed="theme === 'dark'"
          @click="emit('toggle-theme')"
        >
          <span aria-hidden="true">{{ theme === 'dark' ? '☀' : '☾' }}</span>
          <span>{{ theme === 'dark' ? content.header.lightMode : content.header.darkMode }}</span>
        </button>
      </div>
    </div>
  </header>
</template>
