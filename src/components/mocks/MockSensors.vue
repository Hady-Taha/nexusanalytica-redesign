<!-- Illustration of the Nexus Monitor Industrial sensor wall. Not real data. -->
<script setup>
// Sensor types the platform takes in, each with a made-up level history (0..1).
const sensors = [
  { name: 'Temperature', levels: [0.4, 0.55, 0.5, 0.7, 0.62, 0.8, 0.66] },
  { name: 'Humidity', levels: [0.7, 0.6, 0.66, 0.5, 0.58, 0.44, 0.5] },
  { name: 'Electricity', levels: [0.3, 0.5, 0.86, 0.9, 0.7, 0.95, 0.6], alert: true },
  { name: 'Water', levels: [0.5, 0.46, 0.52, 0.5, 0.56, 0.5, 0.54] },
  { name: 'Gas', levels: [0.2, 0.3, 0.26, 0.4, 0.36, 0.5, 0.44] },
  { name: 'Pulse', levels: [0.9, 0.3, 0.86, 0.34, 0.9, 0.3, 0.84] },
]
</script>

<template>
  <div class="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-3" aria-hidden="true">
    <div
      v-for="(sensor, index) in sensors"
      :key="sensor.name"
      class="rounded-xl border p-3.5"
      :class="sensor.alert ? 'border-flare bg-red/15' : 'border-line bg-ink'"
    >
      <div class="flex items-center justify-between">
        <span class="label text-fog">{{ sensor.name }}</span>
        <span class="size-1.5 rounded-full" :class="sensor.alert ? 'blink bg-flare' : 'bg-paper/40'" />
      </div>
      <div class="mt-5 flex h-16 items-end gap-1">
        <span
          v-for="(level, bar) in sensor.levels"
          :key="bar"
          class="bar flex-1 origin-bottom rounded-t-sm"
          :class="sensor.alert ? 'bg-flare' : 'bg-paper/70'"
          :style="{ height: `${level * 100}%`, animationDelay: `${(index * 7 + bar) * -0.23}s` }"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.bar {
  animation: breathe 2.6s ease-in-out infinite alternate;
}
.blink {
  animation: blink 1.4s steps(2) infinite;
}

@keyframes breathe {
  from {
    transform: scaleY(0.55);
  }
  to {
    transform: scaleY(1);
  }
}
@keyframes blink {
  50% {
    opacity: 0.25;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bar,
  .blink {
    animation: none;
  }
}
</style>
