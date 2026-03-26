<script setup lang="ts">
import type { SiteContent } from '@/types/content'

defineProps<{
  content: SiteContent
}>()
</script>

<template>
  <section id="contact" class="py-10 sm:py-14">
    <div class="interactive-panel reveal rounded-[2.5rem] bg-slate-950 px-6 py-10 text-white sm:px-10 sm:py-14" data-reveal>
      <div class="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div class="max-w-3xl">
          <p class="eyebrow text-white/60">{{ content.contact.eyebrow }}</p>
          <h2 class="mt-3 text-4xl font-bold tracking-[-0.05em] sm:text-6xl">{{ content.contact.title }}</h2>
          <p class="mt-5 text-base leading-8 text-white/75">{{ content.contact.description }}</p>
        </div>

        <div class="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <a
            :href="`mailto:${content.contact.email}`"
            class="interactive-lift inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {{ content.contact.email }}
          </a>
          <a
            :href="content.contact.secondaryHref"
            target="_blank"
            rel="noreferrer"
            class="interactive-lift inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/6 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2C6.48 2 2 6.59 2 12.25c0 4.52 2.87 8.35 6.84 9.71.5.1.66-.22.66-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .08 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.64-1.37-2.22-.26-4.55-1.15-4.55-5.11 0-1.13.39-2.05 1.03-2.78-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.28 9.28 0 0 1 12 6.9c.85 0 1.7.12 2.49.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.73 1.03 1.65 1.03 2.78 0 3.97-2.33 4.84-4.55 5.1.36.32.68.95.68 1.92 0 1.38-.01 2.49-.01 2.83 0 .27.18.59.67.49A10.27 10.27 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z"
              />
            </svg>
            {{ content.contact.secondaryLabel }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
