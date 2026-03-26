<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import AchievementsSection from '@/components/sections/AchievementsSection.vue'
import ApproachSection from '@/components/sections/ApproachSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import ServicesSection from '@/components/sections/ServicesSection.vue'
import { useRevealAnimations } from '@/composables/useRevealAnimations'
import { useSiteContent } from '@/composables/useSiteContent'
import { useSitePreferences } from '@/composables/useSitePreferences'

const revealRoot = ref<HTMLElement | null>(null)
const { content } = useSiteContent()
const { locale } = useSitePreferences()
const languageTransitionKey = computed(() => locale.value)

watch(content, (value) => {
  document.title = value.meta.title
}, { immediate: true })

useRevealAnimations(revealRoot, locale)
</script>

<template>
  <Transition name="content-fade" mode="out-in">
    <div :key="languageTransitionKey" ref="revealRoot">
      <HeroSection :content="content" />
      <ServicesSection :content="content" />
      <AchievementsSection :content="content" />
      <ApproachSection :content="content" />
      <ContactSection :content="content" />
    </div>
  </Transition>
</template>
