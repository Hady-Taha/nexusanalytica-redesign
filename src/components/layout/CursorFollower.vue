<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { prefersReducedMotion } from '../../composables/useGsap'

const dot = ref(null)
let detach = () => {}

onMounted(() => {
  // Mouse users only: no trailing dot on touch screens or with reduced motion.
  const mouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  if (!mouse || prefersReducedMotion()) return

  gsap.set(dot.value, { xPercent: -50, yPercent: -50 })
  const moveX = gsap.quickTo(dot.value, 'x', { duration: 0.45, ease: 'power3' })
  const moveY = gsap.quickTo(dot.value, 'y', { duration: 0.45, ease: 'power3' })
  let shown = false

  const onMove = (event) => {
    moveX(event.clientX)
    moveY(event.clientY)
    if (!shown) {
      shown = true
      gsap.to(dot.value, { opacity: 1, duration: 0.3 })
    }
  }

  // The dot swells over anything clickable. On red surfaces the difference
  // blend would turn it cyan, so there it stays a small ink dot instead.
  const onOver = (event) => {
    const onRed = Boolean(event.target.closest?.('[data-surface="red"], .pill-red'))
    const interactive = !onRed && event.target.closest?.('a, button, [data-cursor]')
    dot.value.classList.toggle('on-red', onRed)
    gsap.to(dot.value, { scale: interactive ? 4 : 1, duration: 0.4, ease: 'power3.out' })
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('pointerover', onOver, { passive: true })
  detach = () => {
    window.removeEventListener('pointermove', onMove)
    document.removeEventListener('pointerover', onOver)
  }
})

onBeforeUnmount(() => detach())
</script>

<template>
  <div
    ref="dot"
    class="cursor-dot pointer-events-none fixed top-0 left-0 z-[70] size-3.5 rounded-full bg-chalk opacity-0 mix-blend-difference"
    aria-hidden="true"
  />
</template>

<style scoped>
.cursor-dot.on-red {
  background-color: var(--color-night);
  mix-blend-mode: normal;
}
</style>
