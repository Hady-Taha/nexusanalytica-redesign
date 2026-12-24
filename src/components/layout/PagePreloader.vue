<script setup>
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '../../composables/useGsap'
import { finishIntro } from '../../composables/useIntro'
import { lockScroll } from '../../composables/useLenis'
import NexusMark from '../ui/NexusMark.vue'

const root = ref(null)
const number = ref(null)
const bar = ref(null)
const count = ref(0)
const done = ref(false)

onMounted(async () => {
  if (prefersReducedMotion()) {
    done.value = true
    finishIntro()
    return
  }

  lockScroll(true)

  // Count to 100 while the fonts load: headlines are measured line by line,
  // so they must not be split before the real typeface is in.
  const counter = { value: 0 }
  const counting = gsap
    .timeline()
    .to(counter, {
      value: 100,
      duration: 1.7,
      ease: 'power2.inOut',
      onUpdate: () => (count.value = Math.round(counter.value)),
    })
    .fromTo(
      bar.value,
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: 1.7, ease: 'power2.inOut' },
      0,
    )

  await Promise.all([counting.then(), document.fonts.ready])

  gsap
    .timeline({
      onComplete: () => {
        done.value = true
        ScrollTrigger.refresh()
      },
    })
    .to(number.value, { yPercent: -110, duration: 0.55, ease: 'power3.in' })
    .add(() => {
      lockScroll(false)
      finishIntro()
    })
    .to(root.value, { yPercent: -100, duration: 1, ease: 'power4.inOut' })
})
</script>

<template>
  <div
    v-if="!done"
    ref="root"
    class="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-5 py-6 motion-reduce:hidden md:px-10 md:py-8"
    role="status"
    aria-label="Loading"
  >
    <div class="flex items-center justify-between">
      <NexusMark class="size-9 text-paper" />
      <span class="label text-fog">Energy · Data · Strategy</span>
    </div>

    <div>
      <div class="overflow-hidden">
        <div
          ref="number"
          class="display flex items-start text-[clamp(6rem,26vw,22rem)] leading-[0.8] tabular-nums"
        >
          {{ String(count).padStart(3, '0') }}
          <span class="mt-[0.12em] ml-2 text-[0.22em] text-flare">%</span>
        </div>
      </div>
      <div class="mt-6 h-px bg-line">
        <div ref="bar" class="h-full bg-flare" />
      </div>
    </div>
  </div>
</template>
