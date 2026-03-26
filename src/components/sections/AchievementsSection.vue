<script setup lang="ts">
import type { SiteContent } from '@/types/content'

defineProps<{
  content: SiteContent
}>()
</script>

<template>
  <section id="achievements" class="py-10 sm:py-14">
    <div class="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div class="max-w-3xl reveal" data-reveal>
        <p class="eyebrow">{{ content.achievements.eyebrow }}</p>
        <h2 class="mt-3 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">{{ content.achievements.title }}</h2>
      </div>
      <p class="max-w-xl text-base leading-8 text-[var(--text-secondary)] reveal" data-reveal>{{ content.achievements.description }}</p>
    </div>

    <div class="grid gap-5 md:grid-cols-3">
      <article
        v-for="item in content.achievements.items"
        :key="item.title"
        class="panel interactive-panel reveal rounded-[2rem] p-6"
        data-reveal
      >
        <p class="text-4xl font-bold tracking-[-0.05em]">{{ item.value }}</p>
        <h3 class="mt-4 text-xl font-bold">{{ item.title }}</h3>
        <p class="mt-3 text-sm leading-7 text-[var(--text-muted)]">{{ item.text }}</p>
      </article>
    </div>
  </section>
</template>
