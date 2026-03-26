import { computed } from 'vue'

import { en } from '@/content/en'
import { fr } from '@/content/fr'
import { useSitePreferences } from '@/composables/useSitePreferences'
import type { Locale, SiteContent } from '@/types/content'

const messages: Record<Locale, SiteContent> = { en, fr }

export function useSiteContent() {
  const { locale } = useSitePreferences()
  const content = computed(() => messages[locale.value])

  return { content }
}
