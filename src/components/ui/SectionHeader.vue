<script setup>
import { ref } from 'vue'
import { useGsap } from '../../composables/useGsap'

defineProps({
  index: { type: String, required: true },
  label: { type: String, required: true },
  // Set on paper-coloured sections.
  light: { type: Boolean, default: false },
})

const root = ref(null)

useGsap(root, ({ revealLines }) => {
  revealLines('.section-title')
})
</script>

<template>
  <header ref="root" class="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
    <!-- The title never shrinks: when the aside cannot fit beside it, the aside drops below. -->
    <div class="max-w-full shrink-0">
      <p class="label mb-5" :class="light ? 'text-smoke' : 'text-fog'">
        <span :class="light ? 'text-signal' : 'text-flare'">({{ index }})</span> {{ label }}
      </p>
      <h2 class="section-title display text-[clamp(2.1rem,5.2vw,5.2rem)]"><slot /></h2>
    </div>

    <div
      v-if="$slots.aside"
      class="max-w-md min-w-0 grow basis-72 text-lg leading-snug"
      :class="light ? 'text-smoke' : 'text-fog'"
    >
      <slot name="aside" />
    </div>

    <div v-if="$slots.action" class="shrink-0"><slot name="action" /></div>
  </header>
</template>
