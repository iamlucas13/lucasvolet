<script setup lang="ts">
import type { SiteContent } from '@/types/content'

defineProps<{
  content: SiteContent
}>()
</script>

<template>
  <section class="hero grid gap-8 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16">
    <div class="hero-copy space-y-8 reveal" data-reveal>
      <p class="eyebrow">
        {{ content.hero.eyebrow }}
      </p>

      <div class="space-y-5">
        <h1 class="hero-title max-w-4xl font-display text-5xl leading-[0.95] tracking-[-0.05em] sm:text-6xl lg:text-[6.8rem]">
          {{ content.hero.title }}
          <span class="mt-2 block text-balance text-transparent bg-gradient-to-r from-amber-500 via-orange-500 to-sky-600 bg-clip-text dark:from-amber-300 dark:via-cyan-300 dark:to-indigo-300">
            {{ content.hero.titleAccent }}
          </span>
        </h1>

        <p class="hero-lead max-w-3xl text-lg leading-8 text-[var(--text-secondary)] sm:text-xl">
          {{ content.hero.description }}
        </p>
      </div>

      <div class="hero-cta flex flex-col gap-3 sm:flex-row">
        <a
          href="#services"
          class="interactive-lift inline-flex items-center justify-center rounded-full bg-[var(--text-primary)] px-6 py-3 text-sm font-semibold text-[var(--page-bg)] transition hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
        >
          {{ content.hero.primaryCta }}
        </a>
        <a
          href="#contact"
          class="interactive-lift inline-flex items-center justify-center rounded-full border border-black/10 px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] dark:border-white/10 dark:hover:bg-white/10"
        >
          {{ content.hero.secondaryCta }}
        </a>
      </div>

      <dl v-if="content.stats.length" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div
          v-for="stat in content.stats"
          :key="stat.label"
          class="panel interactive-panel rounded-[1.5rem] p-4"
        >
          <dt class="text-sm text-[var(--text-muted)]">{{ stat.label }}</dt>
          <dd class="mt-3 text-3xl font-bold tracking-[-0.04em]">{{ stat.value }}</dd>
        </div>
      </dl>
    </div>

    <aside class="panel interactive-panel reveal rounded-[2rem] p-5 sm:p-7" :aria-label="content.profile.ariaLabel" data-reveal>
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="text-sm font-semibold text-[var(--text-muted)]">{{ content.profile.label }}</p>
          <p class="mt-2 text-4xl font-bold tracking-[-0.04em]">Lucas</p>
        </div>
        <span class="rounded-full border border-emerald-600/20 bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
          {{ content.profile.availability }}
        </span>
      </div>

      <div class="mt-6 space-y-6">
        <div class="flex justify-center">
          <div class="photo-highlight" aria-label="Photo de profil">
            <div class="photo-glow" aria-hidden="true"></div>
            <div class="photo-frame">
              <img src="/lucas.png" alt="Photo de profil" loading="lazy" />
            </div>
          </div>
        </div>

        <div class="rounded-[1.5rem] bg-[var(--surface-strong)] p-5">
          <h2 class="text-base font-semibold">{{ content.profile.specialtyTitle }}</h2>
          <p class="mt-3 text-base leading-7 text-[var(--text-secondary)]">{{ content.profile.specialtyText }}</p>
          <p v-if="content.hero.photoHint" class="mt-3 text-sm leading-6 text-[var(--text-muted)]">{{ content.hero.photoHint }}</p>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div class="rounded-[1.5rem] bg-slate-950 p-5 text-white">
            <p class="text-sm text-white/65">{{ content.profile.audienceTitle }}</p>
            <p class="mt-3 text-base leading-7">{{ content.profile.audienceText }}</p>
          </div>
          <div class="rounded-[1.5rem] border border-black/10 bg-[var(--surface-soft)] p-5 dark:border-white/10">
            <p class="text-sm text-[var(--text-muted)]">{{ content.profile.outcomeTitle }}</p>
            <p class="mt-3 text-base leading-7 text-[var(--text-secondary)]">{{ content.profile.outcomeText }}</p>
          </div>
        </div>
      </div>
    </aside>
  </section>
</template>
