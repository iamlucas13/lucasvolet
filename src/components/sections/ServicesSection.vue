<script setup lang="ts">
import type { SiteContent } from '@/types/content'

defineProps<{
  content: SiteContent
}>()
</script>

<template>
  <section id="services" class="py-10 sm:py-14">
    <div class="mb-8 max-w-3xl reveal" data-reveal>
      <p class="eyebrow">{{ content.services.eyebrow }}</p>
      <h2 class="mt-3 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">{{ content.services.title }}</h2>
      <p class="mt-4 text-base leading-8 text-[var(--text-secondary)]">{{ content.services.description }}</p>
    </div>

    <div class="grid gap-5 md:grid-cols-3">
      <article
        v-for="service in content.services.items"
        :key="service.title"
        class="panel interactive-panel reveal rounded-[2rem] p-6"
        data-reveal
      >
        <h3 class="text-2xl font-bold tracking-[-0.04em]">{{ service.title }}</h3>
        <p class="mt-4 text-sm leading-7 text-[var(--text-muted)]">{{ service.text }}</p>
      </article>
    </div>
  </section>
</template>
