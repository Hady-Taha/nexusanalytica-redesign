<script setup>
import { focusAreas } from '../../data/site'
import MarqueeRow from '../ui/MarqueeRow.vue'
</script>

<template>
  <div data-surface="red" class="keep-dark bg-red py-5 text-paper md:py-7">
    <MarqueeRow :items="focusAreas" :duration="38">
      <template #default="{ item }">
        <span class="display px-6 text-[clamp(2rem,5.2vw,5rem)] whitespace-nowrap md:px-10">
          {{ item }}
        </span>
        <svg viewBox="0 0 24 24" class="size-[clamp(1.2rem,2.6vw,2.6rem)] shrink-0 fill-ink" aria-hidden="true">
          <path d="M13 2L4 14h7l-1 8 10-13h-7z" />
        </svg>
      </template>
    </MarqueeRow>
  </div>
</template>
