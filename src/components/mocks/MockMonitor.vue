<!-- Illustration of the Nexus Monitor RE dashboard: an output curve and string status. Not real data. -->
<script setup>
// Status of each string in the strip under the chart: ok, warn or fault.
const strings = Array.from({ length: 24 }, (_, index) =>
  index === 9 ? 'fault' : index === 4 || index === 17 ? 'warn' : 'ok',
)
</script>

<template>
  <div class="w-full rounded-2xl bg-ink p-5 text-paper shadow-2xl shadow-night/30" aria-hidden="true">
    <div class="flex items-center justify-between">
      <span class="label text-fog">Farm output</span>
      <span class="label flex items-center gap-2"><span class="blink size-1.5 rounded-full bg-flare" />Live</span>
    </div>

    <svg viewBox="0 0 320 150" class="mt-4 w-full" fill="none">
      <defs>
        <linearGradient id="monitor-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" class="[stop-color:var(--color-flare)]" stop-opacity="0.55" />
          <stop offset="1" class="[stop-color:var(--color-flare)]" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 38h320M0 76h320M0 114h320" class="stroke-line" stroke-dasharray="2 5" />
      <path d="M0 138C54 136 74 26 160 24s106 112 160 114v12H0z" fill="url(#monitor-fill)" />
      <path d="M0 138C54 136 74 26 160 24s106 112 160 114" class="stroke-flare" stroke-width="2.5" />
      <path d="M0 140C60 138 84 46 164 44s96 94 156 96" class="stroke-paper" stroke-opacity="0.45" stroke-dasharray="4 5" />
      <g class="scan">
        <path d="M0 6v140" class="stroke-paper" stroke-opacity="0.7" />
        <circle cx="0" cy="6" r="3" class="fill-paper" />
      </g>
    </svg>

    <div class="mt-4 flex items-center justify-between">
      <span class="label text-fog">Strings</span>
      <span class="label text-fog">1 fault · 2 warnings</span>
    </div>
    <div class="mt-2 grid grid-cols-12 gap-1.5">
      <span
        v-for="(status, index) in strings"
        :key="index"
        class="h-3 rounded-sm"
        :class="{
          'bg-paper/20': status === 'ok',
          'bg-ember': status === 'warn',
          'blink bg-flare': status === 'fault',
        }"
      />
    </div>
  </div>
</template>

<style scoped>
.scan {
  animation: scan 5s linear infinite;
}
.blink {
  animation: blink 1.4s steps(2) infinite;
}

@keyframes scan {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(320px);
  }
}
@keyframes blink {
  50% {
    opacity: 0.25;
  }
}

@media (prefers-reduced-motion: reduce) {
  .scan {
    animation: none;
    transform: translateX(160px);
  }
  .blink {
    animation: none;
  }
}
</style>
