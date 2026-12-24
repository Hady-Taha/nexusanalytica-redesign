<!-- Illustration of the Nexus Charge app: a map, a route and a charger sheet. Not real data. -->
<template>
  <div
    class="relative mx-auto aspect-[10/19] h-full max-h-[30rem] rounded-[2.4rem] border border-paper/25 bg-ink p-2 shadow-2xl shadow-ink/60"
    aria-hidden="true"
  >
    <div class="relative h-full overflow-hidden rounded-[1.9rem] bg-coal">
      <svg viewBox="0 0 200 380" class="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" fill="none">
        <g stroke="#2c2c33" stroke-width="7" stroke-linecap="round">
          <path d="M-10 64L210 34M-10 152L210 124M-10 248L210 228M-10 330L210 306" />
          <path d="M44-10l18 400M126-10l26 400" />
        </g>
        <path class="route" d="M53 300l5-64 78-8-7-98 26-4" stroke="#f2eee7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />

        <g fill="#101013" stroke="#a09fa8" stroke-width="1.5">
          <circle cx="92" cy="58" r="6" />
          <circle cx="30" cy="96" r="6" />
          <circle cx="172" cy="222" r="6" />
          <circle cx="168" cy="338" r="6" />
        </g>

        <circle class="ping" cx="155" cy="126" r="10" fill="#ff4433" />
        <circle cx="155" cy="126" r="10" fill="#d50a18" stroke="#f2eee7" stroke-width="2" />
        <path d="M156.500 119l-5 7.500h4l-1.500 6.500 5.500-8h-4z" fill="#f2eee7" />

        <circle cx="53" cy="300" r="6" fill="#f2eee7" />
        <circle cx="53" cy="300" r="11" stroke="#f2eee7" stroke-opacity="0.4" />
      </svg>

      <div class="absolute inset-x-2.5 bottom-2.5 rounded-2xl bg-paper p-3.5 text-ink">
        <div class="flex items-center justify-between">
          <span class="label text-smoke">Nearest charger</span>
          <span class="label flex items-center gap-1.5">
            <span class="blink size-1.5 rounded-full bg-red" />Available
          </span>
        </div>
        <p class="mt-2 text-lg leading-tight font-bold">Private charger</p>
        <div class="label mt-3 rounded-full bg-ink py-2.5 text-center text-paper">Start charging</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.route {
  stroke-dasharray: 6 7;
  animation: travel 1.4s linear infinite;
}
.ping {
  transform-box: fill-box;
  transform-origin: center;
  animation: ping 2s ease-out infinite;
}
.blink {
  animation: blink 1.6s steps(2) infinite;
}

@keyframes travel {
  to {
    stroke-dashoffset: -26;
  }
}
@keyframes ping {
  from {
    transform: scale(1);
    opacity: 0.6;
  }
  to {
    transform: scale(3.2);
    opacity: 0;
  }
}
@keyframes blink {
  50% {
    opacity: 0.25;
  }
}

@media (prefers-reduced-motion: reduce) {
  .route,
  .ping,
  .blink {
    animation: none;
  }
}
</style>
