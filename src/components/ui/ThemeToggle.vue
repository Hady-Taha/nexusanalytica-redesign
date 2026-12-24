<script setup>
import { ref } from 'vue'
import { theme, toggleTheme } from '../../composables/useTheme'

const button = ref(null)
</script>

<template>
  <button
    ref="button"
    type="button"
    class="flex size-10 cursor-pointer items-center justify-center rounded-full border border-paper/25 transition-colors duration-500 ease-expo hover:border-paper hover:bg-paper hover:text-ink"
    :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`"
    @click="toggleTheme(button)"
  >
    <!-- Half-filled disc: it turns over when the theme does. -->
    <svg
      viewBox="0 0 24 24"
      class="size-[1.15rem] transition-transform duration-700 ease-expo motion-reduce:transition-none"
      :class="{ 'rotate-180': theme === 'light' }"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" stroke-width="1.5" />
      <path d="M12 3.75a8.25 8.25 0 0 1 0 16.5z" fill="currentColor" />
    </svg>
  </button>
</template>
