<script setup lang="ts">
import { computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import { useSiteContent } from '@/composables/useSiteContent'

const route = useRoute()
const { content } = useSiteContent()

const project = computed(() =>
  content.value.work.items.find((item) => item.slug === String(route.params.slug)),
)

watch([content, project], ([nextContent, nextProject]) => {
  document.title = nextProject ? `${nextProject.title} | Lucas` : nextContent.projectPage.notFoundTitle
}, { immediate: true })
</script>

<template>
  <section v-if="project" class="py-10 sm:py-14">
    <RouterLink
      to="/#work"
      class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-white dark:border-white/10 dark:bg-white/8 dark:hover:bg-white/14"
    >
      <span aria-hidden="true">←</span>
      <span>{{ content.projectPage.backLabel }}</span>
    </RouterLink>

    <div class="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div class="space-y-6">
        <p class="eyebrow">{{ project.tag }}</p>
        <h1 class="max-w-4xl text-4xl font-bold tracking-[-0.05em] sm:text-6xl">{{ project.title }}</h1>
        <p class="max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">{{ project.description }}</p>

        <div
          class="h-72 rounded-[2rem] bg-gradient-to-br p-8 sm:h-80"
          :class="project.accent"
          aria-hidden="true"
        >
          <div class="flex h-full items-end justify-between">
            <span class="rounded-full bg-black/18 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-sm">
              {{ project.tag }}
            </span>
            <span class="text-sm font-semibold text-white/90">{{ project.year }}</span>
          </div>
        </div>
      </div>

      <aside class="panel rounded-[2rem] p-6 sm:p-8">
        <dl class="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
          <div>
            <dt class="text-sm font-semibold text-[var(--text-muted)]">{{ content.projectPage.clientLabel }}</dt>
            <dd class="mt-2 text-base leading-7">{{ project.client }}</dd>
          </div>
          <div>
            <dt class="text-sm font-semibold text-[var(--text-muted)]">{{ content.projectPage.sectorLabel }}</dt>
            <dd class="mt-2 text-base leading-7">{{ project.sector }}</dd>
          </div>
          <div>
            <dt class="text-sm font-semibold text-[var(--text-muted)]">{{ content.projectPage.durationLabel }}</dt>
            <dd class="mt-2 text-base leading-7">{{ project.duration }}</dd>
          </div>
        </dl>

        <div class="mt-8 rounded-[1.5rem] bg-[var(--surface-strong)] p-5">
          <h2 class="text-lg font-bold">{{ content.projectPage.challengeLabel }}</h2>
          <p class="mt-3 text-base leading-7 text-[var(--text-secondary)]">{{ project.challenge }}</p>
        </div>

        <div class="mt-4 rounded-[1.5rem] border border-black/10 bg-[var(--surface-soft)] p-5 dark:border-white/10">
          <h2 class="text-lg font-bold">{{ content.projectPage.impactLabel }}</h2>
          <ul class="mt-4 space-y-3">
            <li v-for="item in project.impact" :key="item" class="flex gap-3 text-sm leading-7 text-[var(--text-secondary)]">
              <span class="mt-2 h-2 w-2 rounded-full bg-emerald-500"></span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </aside>
    </div>

    <section class="mt-10 grid gap-5 lg:grid-cols-3">
      <article
        v-for="detail in project.detailSections"
        :key="detail.title"
        class="panel rounded-[2rem] p-6"
      >
        <p class="eyebrow">{{ content.projectPage.detailLabel }}</p>
        <h2 class="mt-3 text-2xl font-bold tracking-[-0.04em]">{{ detail.title }}</h2>
        <p class="mt-4 text-sm leading-7 text-[var(--text-muted)]">{{ detail.text }}</p>
        <ul class="mt-5 space-y-3">
          <li v-for="item in detail.items" :key="item" class="flex gap-3 text-sm leading-7 text-[var(--text-secondary)]">
            <span class="mt-2 h-2 w-2 rounded-full bg-sky-500"></span>
            <span>{{ item }}</span>
          </li>
        </ul>
      </article>
    </section>
  </section>

  <section v-else class="py-20">
    <div class="panel max-w-3xl rounded-[2rem] p-8">
      <h1 class="text-3xl font-bold tracking-[-0.04em]">{{ content.projectPage.notFoundTitle }}</h1>
      <p class="mt-4 text-base leading-8 text-[var(--text-secondary)]">{{ content.projectPage.notFoundText }}</p>
      <RouterLink
        to="/#work"
        class="mt-6 inline-flex rounded-full bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--page-bg)]"
      >
        {{ content.projectPage.notFoundCta }}
      </RouterLink>
    </div>
  </section>
</template>
