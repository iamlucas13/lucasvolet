import { nextTick, onBeforeUnmount, onMounted, type Ref, watch } from 'vue'

export function useRevealAnimations(rootRef: Ref<HTMLElement | null>, dependencies: Ref<unknown>) {
  let revealObserver: IntersectionObserver | null = null
  let setupTimer: number | null = null

  function clearSetupTimer() {
    if (setupTimer !== null) {
      window.clearTimeout(setupTimer)
      setupTimer = null
    }
  }

  function setupRevealAnimations() {
    const revealElements = rootRef.value?.querySelectorAll<HTMLElement>('[data-reveal]') ?? []
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    revealObserver?.disconnect()
    revealObserver = null

    if (prefersReducedMotion) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return
          }

          entry.target.classList.add('is-visible')
          revealObserver?.unobserve(entry.target)
        })
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -8% 0px',
      },
    )

    revealElements.forEach((element) => revealObserver?.observe(element))
  }

  function scheduleRevealSetup(delay = 0) {
    clearSetupTimer()
    setupTimer = window.setTimeout(() => {
      setupRevealAnimations()
      setupTimer = null
    }, delay)
  }

  onMounted(() => {
    nextTick(() => scheduleRevealSetup())
  })

  watch(dependencies, async () => {
    await nextTick()
    scheduleRevealSetup(220)
  })

  onBeforeUnmount(() => {
    clearSetupTimer()
    revealObserver?.disconnect()
  })
}
