import { ref } from 'vue'

import type { Locale, Theme } from '@/types/content'

const theme = ref<Theme>('dark')
const locale = ref<Locale>('en')

let initialized = false

function applyTheme(nextTheme: Theme) {
  theme.value = nextTheme
  document.documentElement.classList.toggle('dark', nextTheme === 'dark')
  localStorage.setItem('lv-theme', nextTheme)
}

function applyLocale(nextLocale: Locale) {
  locale.value = nextLocale
  document.documentElement.lang = nextLocale
  localStorage.setItem('lv-locale', nextLocale)
}

function toggleTheme() {
  applyTheme(theme.value === 'dark' ? 'light' : 'dark')
}

function initializeSitePreferences() {
  if (initialized) {
    return
  }

  initialized = true

  const savedTheme = localStorage.getItem('lv-theme')
  const savedLocale = localStorage.getItem('lv-locale')
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

  applyTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : systemPrefersDark ? 'dark' : 'light')
  applyLocale(savedLocale === 'fr' || savedLocale === 'en' ? savedLocale : 'en')
}

export function useSitePreferences() {
  return {
    theme,
    locale,
    applyTheme,
    applyLocale,
    toggleTheme,
    initializeSitePreferences,
  }
}
