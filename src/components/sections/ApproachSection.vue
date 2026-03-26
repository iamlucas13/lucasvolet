<script setup lang="ts">
import type { SiteContent } from '@/types/content'

defineProps<{
  content: SiteContent
}>()
</script>

<template>
  <section id="about" class="grid gap-5 py-10 sm:py-14 lg:grid-cols-[0.9fr_1.1fr]">
    <div class="panel interactive-panel reveal rounded-[2rem] p-6 sm:p-8" data-reveal>
      <p class="eyebrow">{{ content.approach.eyebrow }}</p>
      <h2 class="mt-3 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">{{ content.approach.title }}</h2>
      <p class="mt-5 text-base leading-8 text-[var(--text-secondary)]">{{ content.approach.description }}</p>
    </div>

    <div class="panel interactive-panel reveal rounded-[2rem] p-6 sm:p-8" data-reveal>
      <ol class="space-y-6">
        <li
          v-for="step in content.approach.steps"
          :key="step.title"
          class="border-l border-black/12 pl-5 dark:border-white/10"
        >
          <p class="text-xs font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase">{{ step.label }}</p>
          <h3 class="mt-2 text-xl font-semibold">{{ step.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-[var(--text-muted)]">{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
