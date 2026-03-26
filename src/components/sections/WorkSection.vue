<script setup lang="ts">
import { RouterLink } from 'vue-router'

import type { SiteContent } from '@/types/content'

defineProps<{
  content: SiteContent
}>()
</script>

<template>
  <section id="work" class="py-10 sm:py-14">
    <div class="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div class="max-w-3xl reveal" data-reveal>
        <p class="eyebrow">{{ content.work.eyebrow }}</p>
        <h2 class="mt-3 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">{{ content.work.title }}</h2>
      </div>
      <p class="max-w-xl text-base leading-8 text-[var(--text-secondary)] reveal" data-reveal>{{ content.work.description }}</p>
    </div>

    <div class="grid gap-5 lg:grid-cols-3">
      <article
        v-for="project in content.work.items"
        :key="project.slug"
        class="panel interactive-panel reveal flex h-full flex-col rounded-[2rem] p-5"
        data-reveal
      >
        <div
          class="interactive-gradient mb-6 h-52 rounded-[1.6rem] bg-gradient-to-br p-6"
          :class="project.accent"
          aria-hidden="true"
        >
          <div class="flex h-full items-end justify-between">
            <span class="rounded-full bg-black/18 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-sm">
              {{ project.tag }}
            </span>
            <span class="text-sm font-medium text-white/90">{{ project.year }}</span>
          </div>
        </div>
        <h3 class="text-3xl font-bold tracking-[-0.04em]">{{ project.title }}</h3>
        <p class="mt-4 flex-1 text-base leading-7 text-[var(--text-secondary)]">{{ project.description }}</p>
        <div class="mt-6 flex items-center justify-between gap-4">
          <p class="text-sm font-medium text-[var(--text-muted)]">{{ content.work.placeholderLabel }}</p>
          <RouterLink
            :to="{ name: 'project-detail', params: { slug: project.slug } }"
            class="interactive-lift inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
          >
            <span>{{ content.work.viewProjectLabel }}</span>
            <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>
