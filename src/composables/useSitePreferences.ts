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

function changeLocale(nextLocale: Locale) {
  if (locale.value === nextLocale) {
    return
  }

  applyLocale(nextLocale)
  window.location.reload()
}

function toggleTheme() {
  applyTheme(theme.value === 'dark' ? 'light' : 'dark')
  window.location.reload()
}

function initializeSitePreferences() {
  if (initialized) {
    return
  }

  initialized = true

  const savedTheme = localStorage.getItem('lv-theme')
  const savedLocale = localStorage.getItem('lv-locale')

  applyTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark')
  applyLocale(savedLocale === 'fr' || savedLocale === 'en' ? savedLocale : 'en')
}

export function useSitePreferences() {
  return {
    theme,
    locale,
    applyTheme,
    applyLocale,
    changeLocale,
    toggleTheme,
    initializeSitePreferences,
  }
}
