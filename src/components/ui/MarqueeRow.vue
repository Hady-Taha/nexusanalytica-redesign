<script setup>
import { ref } from 'vue'
import { useGsap } from '../../composables/useGsap'

const props = defineProps({
  items: { type: Array, required: true },
  // Seconds for one full loop at rest.
  duration: { type: Number, default: 40 },
  reverse: { type: Boolean, default: false },
})

const root = ref(null)
const track = ref(null)

useGsap(root, ({ gsap, ScrollTrigger }) => {
  const base = props.reverse ? -1 : 1

  // The track holds the list twice, so sliding it by half its width loops seamlessly.
  const loop = gsap.fromTo(
    track.value,
    { xPercent: 0 },
    { xPercent: -50, ease: 'none', duration: props.duration, repeat: -1 },
  )
  // Start far from time zero so the loop has room to play backwards too.
  loop.totalTime(props.duration * 500)
  loop.timeScale(base)

  // Scrolling speeds the row up, and scrolling back up reverses it.
  ScrollTrigger.create({
    trigger: root.value,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate(self) {
      const heading = self.direction * base
      const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(self.getVelocity()) / 350)
      gsap.to(loop, {
        timeScale: heading * boost,
        duration: 0.25,
        overwrite: true,
        onComplete: () => gsap.to(loop, { timeScale: heading, duration: 1.2, overwrite: true }),
      })
    },
  })
})
</script>

<template>
  <div ref="root" class="overflow-hidden">
    <div ref="track" class="flex w-max will-change-transform">
      <div
        v-for="copy in 2"
        :key="copy"
        class="flex shrink-0 items-center"
        :aria-hidden="copy === 2 ? 'true' : undefined"
      >
        <template v-for="(item, index) in items" :key="item">
          <slot :item="item" :index="index">{{ item }}</slot>
        </template>
      </div>
    </div>
  </div>
</template>
