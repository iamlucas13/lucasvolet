<script setup lang="ts">
defineProps<{
  footerText: string
}>()
</script>

<template>
  <footer class="pt-4 text-sm text-[var(--text-muted)]">
    <p>{{ footerText }}</p>
  </footer>
</template>
